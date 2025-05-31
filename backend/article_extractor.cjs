const { chromium } = require('playwright');

async function extractArticle(url) {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(url, { timeout: 30000 });
  // Detect anti-bot/captcha pages
  const bodyText = await page.evaluate(() => document.body.innerText);
  if (/captcha|enable js|please enable javascript|ad blocker|access denied|cloudflare/i.test(bodyText)) {
    await browser.close();
    return '[ANTI_BOT_PAGE]';
  }
  // Try common selectors
  let text = await page.evaluate(() => {
    const selectors = [
      'article',
      '[itemprop="articleBody"]',
      '.article-body',
      '.ArticleBody__content',
      '.story-content',
      '.main-content',
      'main',
    ];
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (el && el.innerText && el.innerText.length > 100) return el.innerText;
    }
    // Fallback: largest text block
    let largest = '';
    function findLargest(node) {
      if (node.nodeType === 3) { // text node
        if (node.textContent.length > largest.length) largest = node.textContent;
      } else if (node.childNodes) {
        node.childNodes.forEach(findLargest);
      }
    }
    findLargest(document.body);
    return largest;
  });
  await browser.close();
  if (text && text.length > 6000) text = text.slice(0, 6000);
  return text || '';
}

if (require.main === module) {
  const url = process.argv[2];
  extractArticle(url)
    .then(text => {
      if (text === '[ANTI_BOT_PAGE]') console.log('[ANTI_BOT_PAGE]');
      else if (text) console.log(text);
      else console.log('[NO_ARTICLE_TEXT]');
    })
    .catch(e => {
      console.log(`[EXTRACT_ERROR] ${e}`);
    });
}

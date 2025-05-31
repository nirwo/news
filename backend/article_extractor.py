import sys
import warnings
from newspaper import Article

if __name__ == "__main__":
    url = sys.argv[1]
    article = Article(url, browser_user_agent=(
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/90.0.4430.212 Safari/537.36"
    ))
    try:
        warnings.filterwarnings("ignore")
        article.download()
        article.parse()
        text = article.text.strip().replace('\n', ' ')
        if text:
            print(text[:6000])
        else:
            print("[NO_ARTICLE_TEXT]")
    except Exception as e:
        print(f"[EXTRACT_ERROR] {e}")

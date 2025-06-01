import { Link } from 'react-router-dom'
import { PlusIcon } from '@heroicons/react/24/outline'

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-xl font-bold text-gray-900">
            AI News Feed
          </Link>
          <div className="flex items-center space-x-4">
            <Link
              to="/add"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              Add Article
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar 
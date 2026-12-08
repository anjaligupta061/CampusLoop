import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="text-center">
      <h1 className="font-heading text-5xl font-bold text-brand-600">404</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Oops! This page does not exist.
      </p>
      <Link
        to="/"
        className="mt-4 inline-block text-brand-600 hover:underline dark:text-brand-500"
      >
        Back to Home
      </Link>
    </div>
  )
}

export default NotFound
import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <>
      <h1 className="h1">Page not found</h1>
      <p>
        That page doesn't exist. <Link to="/">Go to the home page</Link>
      </p>
    </>
  )
}

export default NotFoundPage

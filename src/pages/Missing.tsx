import { Link } from 'react-router-dom'

function Missing() {
  return (
    <section className="card">
      <h2>404</h2>
      <p>Page not found.</p>
      <Link to="/">Go home</Link>
    </section>
  )
}

export default Missing

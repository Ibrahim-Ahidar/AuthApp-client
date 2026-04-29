import { Link } from 'react-router-dom'

function Unauthorized() {
  return (
    <section className="card">
      <h2>Unauthorized</h2>
      <p>You do not have permission to access this page.</p>
      <Link to="/">Go back</Link>
    </section>
  )
}

export default Unauthorized

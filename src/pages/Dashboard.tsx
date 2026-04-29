import { Link } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

function Dashboard() {
  const { auth } = useAuth()

  return (
    <section className="card">
      <h2>Dashboard</h2>
      <p>Welcome {auth.user || 'user'}.</p>
      <p>Your current role ids: {auth.roles.length ? auth.roles.join(', ') : 'none'}.</p>
      <Link to="/employees">View employees</Link>
    </section>
  )
}

export default Dashboard

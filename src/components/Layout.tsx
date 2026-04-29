import { Link, Outlet, useNavigate } from 'react-router-dom'
import axios from '../api/axios'
import useAuth from '../hooks/useAuth'

function Layout() {
  const { auth, setAuth } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await axios.get('/logout', { withCredentials: true })
    } catch (error) {
      // Keep UX smooth even if logout request fails.
      console.error(error)
    } finally {
      setAuth({ user: '', roles: [], accessToken: '' })
      navigate('/login')
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <h1>Employee Portal</h1>
        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/employees">Employees</Link>
          {!auth.user && <Link to="/login">Login</Link>}
          {!auth.user && <Link to="/register">Signup</Link>}
          {auth.user && (
            <button type="button" onClick={handleLogout}>
              Logout
            </button>
          )}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout

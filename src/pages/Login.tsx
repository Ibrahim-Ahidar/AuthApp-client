import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import axios from '../api/axios'
import useAuth from '../hooks/useAuth'

type LocationState = {
  from?: {
    pathname?: string
  }
}

function Login() {
  const { setAuth } = useAuth()
  const userRef = useRef<HTMLInputElement>(null)
  const errRef = useRef<HTMLParagraphElement>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as LocationState)?.from?.pathname || '/'

  const [user, setUser] = useState('')
  const [pwd, setPwd] = useState('')
  const [errMsg, setErrMsg] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    userRef.current?.focus()
  }, [])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)
    setErrMsg('')
    try {
      const response = await axios.post(
        '/login',
        JSON.stringify({ user, pwd }),
        {
          headers: { 'Content-Type': 'application/json' },
          withCredentials: true,
        },
      )
      const accessToken = response?.data?.accessToken as string
      const payload = JSON.parse(atob(accessToken.split('.')[1])) as {
        UserInfo?: { roles?: number[] }
      }
      setAuth({
        user,
        roles: payload?.UserInfo?.roles || [],
        accessToken,
      })
      setUser('')
      setPwd('')
      navigate(from, { replace: true })
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'response' in error &&
        typeof (error as { response?: { status?: number } }).response?.status === 'number'
      ) {
        const status = (error as { response?: { status?: number } }).response?.status
        if (status === 400) setErrMsg('Missing username or password')
        else if (status === 401) setErrMsg('Unauthorized')
        else setErrMsg('Login failed')
      } else {
        setErrMsg('No server response')
      }
      errRef.current?.focus()
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="card auth-card">
      <p ref={errRef} className={errMsg ? 'error' : 'offscreen'} aria-live="assertive">
        {errMsg}
      </p>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username</label>
        <input
          id="username"
          ref={userRef}
          type="text"
          autoComplete="off"
          value={user}
          onChange={(event) => setUser(event.target.value)}
          required
        />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={pwd}
          onChange={(event) => setPwd(event.target.value)}
          required
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
      <p>
        Need an account? <Link to="/register">Register</Link>
      </p>
    </section>
  )
}

export default Login

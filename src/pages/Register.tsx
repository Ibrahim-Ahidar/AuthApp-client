import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from '../api/axios'

function Register() {
  const userRef = useRef<HTMLInputElement>(null)
  const errRef = useRef<HTMLParagraphElement>(null)
  const navigate = useNavigate()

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
      await axios.post(
        '/register',
        JSON.stringify({ user, pwd }),
        {
          headers: { 'Content-Type': 'application/json' },
        },
      )
      setUser('')
      setPwd('')
      navigate('/login')
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'response' in error &&
        typeof (error as { response?: { status?: number } }).response?.status === 'number'
      ) {
        const status = (error as { response?: { status?: number } }).response?.status
        if (status === 409) setErrMsg('Username already exists')
        else if (status === 400) setErrMsg('Missing username or password')
        else setErrMsg('Registration failed')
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
      <h2>Signup</h2>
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
          {isLoading ? 'Creating account...' : 'Create account'}
        </button>
      </form>
      <p>
        Already registered? <Link to="/login">Login</Link>
      </p>
    </section>
  )
}

export default Register

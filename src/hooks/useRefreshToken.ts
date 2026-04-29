import axios from '../api/axios'
import useAuth from './useAuth'

function useRefreshToken() {
  const { setAuth } = useAuth()

  const refresh = async () => {
    const response = await axios.get('/refresh', {
      withCredentials: true,
    })

    setAuth((prev) => ({
      ...prev,
      accessToken: response.data.accessToken as string,
    }))

    return response.data.accessToken as string
  }

  return refresh
}

export default useRefreshToken

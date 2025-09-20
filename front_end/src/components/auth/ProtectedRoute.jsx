import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"

const ProtectedRoute = ({ children }) => {
  const { authToken, loading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!loading && !authToken) {
      navigate("/login")
    }
  }, [authToken, loading, navigate])

  if (loading) return null
  return children
}

export default ProtectedRoute

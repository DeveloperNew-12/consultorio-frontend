import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Layout from './components/Layout'
import Login from './pages/Login'
import AppRouter from './routers/AppRouter'
import { useAuth } from './hooks/useAuth'

function App() {
  const { isAuthenticated } = useAuth()

  return (
    <div className="App">
      <Toaster position="top-right" />
      <Routes>
        <Route 
          path="/login" 
          element={!isAuthenticated ? <Login /> : <Navigate to="/admin/dashboard" />} 
        />
        <Route 
          path="/admin/*" 
          element={isAuthenticated ? <AppRouter /> : <Navigate to="/login" />} 
        />
        <Route path="/" element={<Navigate to="/admin/dashboard" />} />
      </Routes>
    </div>
  )
}

export default App

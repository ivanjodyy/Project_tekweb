import React from 'react'
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Watchlist from './pages/Watchlist'
import Feed from './pages/Feed'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Register from './pages/Register'
import Admin from './pages/Admin'

function ProtectedRoute({ children, requireAdmin = false }) {
  const { isAuthenticated, isAdmin, loading } = useAuth()
  if (loading) return <div>Loading...</div>
  if (!isAuthenticated) return <Navigate to="/login" />
  if (requireAdmin && !isAdmin) return <Navigate to="/" />
  return children
}

function AppContent() {
  const { isAuthenticated, isAdmin, logout } = useAuth()
  return (
    <div>
      <header className="border-b bg-white/70 sticky top-0 z-10">
        <nav className="container-xxl flex items-center justify-between h-16">
          <div className="font-bold"> SceneShelf</div>
          <div className="flex gap-2 items-center">
            <NavLink to="/" className={({ isActive }) => isActive ? 'bg-black text-white px-3 py-2 rounded' : 'px-3 py-2'}>Home</NavLink>
            <NavLink to="/explore" className={({ isActive }) => isActive ? 'bg-black text-white px-3 py-2 rounded' : 'px-3 py-2'}>Explore</NavLink>
            {isAuthenticated && <NavLink to="/watchlist" className={({ isActive }) => isActive ? 'bg-black text-white px-3 py-2 rounded' : 'px-3 py-2'}>Watchlist</NavLink>}
            {isAuthenticated && <NavLink to="/feed" className={({ isActive }) => isActive ? 'bg-black text-white px-3 py-2 rounded' : 'px-3 py-2'}>Feed</NavLink>}
            {isAdmin && <NavLink to="/admin" className={({ isActive }) => isActive ? 'bg-red-600 text-white px-3 py-2 rounded' : 'px-3 py-2'}>Admin</NavLink>}
            {isAuthenticated ? (
              <>
                <NavLink to="/profile" className={({ isActive }) => isActive ? 'bg-black text-white px-3 py-2 rounded' : 'px-3 py-2'}>Profile</NavLink>
                <button onClick={logout} className="text-red-600 px-3 py-2">Logout</button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={({ isActive }) => isActive ? 'bg-blue-600 text-white px-3 py-2 rounded' : 'px-3 py-2'}>Login</NavLink>
                <NavLink to="/register" className={({ isActive }) => isActive ? 'bg-green-600 text-white px-3 py-2 rounded' : 'px-3 py-2'}>Register</NavLink>
              </>
            )}
          </div>
        </nav>
      </header>
      <main className="container-xxl py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/watchlist" element={<ProtectedRoute><Watchlist /></ProtectedRoute>} />
          <Route path="/feed" element={<ProtectedRoute><Feed /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute requireAdmin><Admin /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  )
}
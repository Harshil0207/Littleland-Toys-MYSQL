import React from 'react'
import { LogOut } from 'lucide-react'
import useAuth from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

function Navbar({ onToggleSidebar }) {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }
  return (
    <header className="w-full border-b border-slate-200 px-4 py-3 flex items-center justify-between bg-black/95">
      <button className="lg:hidden p-2 rounded border border-slate-200 text-white" onClick={onToggleSidebar} aria-label="Toggle sidebar">☰</button>
      <div className="font-semibold text-gray-100">Admin Panel</div>
      <button
        onClick={handleLogout}
        className="p-2 rounded-lg text-red-300 hover:text-white hover:bg-red-500/20 border border-red-500/30 transition-colors"
        aria-label="Logout"
        title="Logout"
      >Logout
        {/* <LogOut className="w-5 h-5" /> */}
      </button>
    </header>
  )
}

export default Navbar
import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, PlusSquare, LogOut } from 'lucide-react'
import { motion } from 'framer-motion'
import useAuth from '../hooks/useAuth'
import logo from '../assets/logo.png'

function Sidebar() {
  // const navigate = useNavigate()
  // const { logout } = useAuth()

  // const handleLogout = async () => {
  //   await logout()
  //   navigate('admin/login')
  // }

  const linkBase = `
    flex items-center gap-3 px-4 py-3 text-slate-600
    hover:bg-slate-100 hover:text-slate-900
    transition-all duration-300 ease-in-out
    rounded-xl text-sm font-medium group lg:justify-center lg:group-hover/sidebar:justify-start
  `
  const activeClass = `
    flex items-center gap-3 px-4 py-3 text-slate-900
    bg-slate-100 font-semibold rounded-xl text-sm
    border-l-4 border-slate-800 shadow-sm lg:justify-center lg:group-hover/sidebar:justify-start
  `

  return (
    <aside className="w-full h-full sm:w-64 md:w-64 lg:w-16 lg:hover:w-64 overflow-hidden transition-[width] duration-300 ease-in-out bg-slate-200 backdrop-blur-xl shadow-xl border-r border-slate-200 flex flex-col group/sidebar">
      {/* Logo */}
      <div className="flex items-center gap-3 p-6 border-b border-slate-200 lg:justify-center lg:group-hover/sidebar:justify-start">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18 }}
          className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md ring-1 ring-slate-200 shrink-0"
        >
          <img src={logo} alt="LittleLand" className="w-10 h-10 object-contain" />
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="block lg:hidden lg:group-hover/sidebar:block transition-opacity duration-200">
          <div className="text-lg font-bold tracking-tight text-slate-900">LittleLand</div>
          <div className="text-xs text-slate-500 -mt-0.5">Admin</div>
        </motion.div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-4 space-y-2 px-3">
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 }}>
          <NavLink to="/dashboard" className={({ isActive }) => (isActive ? activeClass : linkBase)}>
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            <span className="inline-block lg:hidden lg:group-hover/sidebar:inline-block transition-opacity text-gray-900 duration-200">Dashboard</span>
          </NavLink>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          <NavLink to="/add-product" className={({ isActive }) => (isActive ? activeClass : linkBase)}>
            <PlusSquare className="w-4 h-4 shrink-0" />
            <span className="inline-block lg:hidden lg:group-hover/sidebar:inline-block transition-opacity duration-200">Add Product </span>
          </NavLink>
        </motion.div>
      </nav>

      {/* Logout */}
      {/* <motion.button
        whileHover={{ scale: 1.02, x: 4 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleLogout}
        className="mx-3 mb-5 flex items-center gap-3 px-4 py-3 text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl text-sm font-medium shadow-sm border border-rose-100"
      >
        <LogOut className="w-4 h-4 shrink-0" />
        <span className="inline-block lg:hidden lg:group-hover/sidebar:inline-block transition-opacity duration-200">Logout</span>
      </motion.button> */}
    </aside>
  )
}

export default Sidebar


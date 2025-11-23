import React from 'react'

function Card({ className = '', children }) {
  return (
    <div className={`bg-white rounded-2xl shadow-md border border-slate-200 ${className}`}>
      {children}
    </div>
  )
}

export default Card
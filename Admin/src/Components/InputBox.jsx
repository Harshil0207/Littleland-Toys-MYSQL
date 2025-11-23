import React from 'react'

function InputBox({ label, icon, className = '', ...props }) {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {icon}
          </div>
        )}
        <input
          className={`w-full ${icon ? 'pl-10' : 'pl-4'} pr-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-slate-300 focus:border-slate-300 transition`}
          {...props}
        />
      </div>
    </div>
  )
}

export default InputBox
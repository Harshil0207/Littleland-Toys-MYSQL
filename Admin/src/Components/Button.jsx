import React from 'react'

function Button({ text, onClick, disabled, loading, className = '', ...props }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded ${disabled ? 'opacity-60 cursor-not-allowed' : ''} ${className}`}
      {...props}
    >
      {loading ? '...' : text}
    </button>
  )
}

export default Button
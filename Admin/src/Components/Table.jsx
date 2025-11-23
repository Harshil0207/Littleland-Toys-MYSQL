import React from 'react'
import { Package, Edit, Trash2 } from 'lucide-react'
import { motion } from 'framer-motion'

function Table({ 
  data = [], 
  columns = [], 
  loading = false, 
  emptyMessage = "No data found",
  emptyDescription = "Try adjusting your filter criteria",
  onEdit,
  onDelete,
  className = ""
}) {

  const getColumnClass = (column) => {
    const baseClass = "px-3 sm:px-4 py-3 text-left text-[10px] sm:text-xs font-semibold text-gray-600 uppercase tracking-wider"
    
    if (column.hideOnMobile) {
      return `${baseClass} hidden sm:table-cell`
    }
    if (column.hideOnTablet) {
      return `${baseClass} hidden md:table-cell`
    }
    
    return baseClass
  }

  const getCellClass = (column) => {
    const baseClass = "px-3 sm:px-4 py-3 align-top"
    
    if (column.hideOnMobile) {
      return `${baseClass} hidden sm:table-cell`
    }
    if (column.hideOnTablet) {
      return `${baseClass} hidden md:table-cell`
    }
    
    return baseClass
  }

  const renderCellContent = (item, column, index) => {
    if (column.render) {
      return column.render(item, index)
    }
    
    if (column.key) {
      const value = column.key.split('.').reduce((obj, key) => obj?.[key], item)
      return value || 'N/A'
    }
    
    return ''
  }

  const renderMobileInfo = (item, columns) => {
    const mobileColumns = columns.filter(col => col.hideOnMobile || col.hideOnTablet)
    
    if (mobileColumns.length === 0) return null
    
    return (
      <div className="sm:hidden mt-2 space-y-1">
        {mobileColumns.map((column, index) => (
          <div key={index} className="text-xs text-gray-600">
            <span className="font-medium">{column.label}:</span> {renderCellContent(item, column, index)}
          </div>
        ))}
      </div>
    )
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-10 sm:p-12 flex items-center justify-center">
        <div className="flex flex-col items-center justify-center text-gray-600">
          <div className="w-8 h-8 border-2 border-gray-300 border-t-gray-600 rounded-full mb-4 animate-spin"></div>
          <p className="font-medium">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden ${className}`}>
      {/* Unified card grid for all screens */}
      <div className="grid grid-cols-1 [@media(min-width:450px)]:grid-cols-2 [@media(min-width:650px)]:grid-cols-3 [@media(min-width:850px)]:grid-cols-4 [@media(min-width:1050px)]:grid-cols-5 gap-4 p-3 sm:p-4">
        {data.map((item, index) => {
          const desc = String(item.description || '')
            .split(/\s+/)
            .slice(0, 8)
            .join(' ')
            .concat(String(item.description || '').trim().split(/\s+/).length > 8 ? '…' : '')

          return (
            <motion.div
              key={item._id || item.id || index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -2, scale: 1.01 }}
              className="relative bg-white/90 backdrop-blur rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="p-3 sm:p-2">
                <div className="w-full flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="w-full aspect-square rounded-xl overflow-hidden flex items-center justify-center shadow-md bg-gradient-to-br from-slate-50 to-slate-100 ring-1 ring-slate-200"
                  >
                    {Array.isArray(item.images) && item.images[0] ? (
                      <img src={item.images[0]} alt={item.title} className="w-full h-full object-contain p-1" />
                    ) : (
                      <Package className="w-8 h-8 sm:w-9 sm:h-9 text-slate-400" />
                    )}
                  </motion.div>
                </div>

                <div className="mt-3">
                  <div className="font-semibold text-slate-900 text-sm line-clamp-1 text-center">{item.title}</div>
                  <div className="text-xs text-slate-600 mt-1 line-clamp-2 text-center">{desc}</div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium shadow-sm">
                    ₹{item.price}
                  </span>
                  <span className="inline-flex items-center px-2 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-medium">
                    {item?.categoryId?.age || 'N/A'}
                  </span>
                </div>

                {(onEdit || onDelete) && (
                  <div className="mt-3 flex items-center justify-center gap-2 sm:gap-3">
                    {onEdit && (
                      <button
                        onClick={() => onEdit(item)}
                        className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors shadow-sm"
                        aria-label="Edit"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={() => onDelete(item)}
                        className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rose-600 text-white hover:bg-rose-500 transition-colors shadow-sm"
                        aria-label="Delete"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )
        })}
        {!data.length && !loading && (
          <div className="col-span-full text-center text-gray-500 py-10">
            <div className="flex flex-col items-center justify-center">
              <Package className="w-12 h-12 mb-4 text-gray-300" />
              <p className="text-lg font-medium">{emptyMessage}</p>
              <p className="text-sm">{emptyDescription}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Table

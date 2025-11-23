import React from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

function Pagination({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  loading = false,
  totalItems = 0,
  itemsPerPage = 10 
}) {
  if (loading || totalItems === 0) return null

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page)
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <motion.div
      variants={itemVariants}
      className="flex justify-center items-center"
    >
      <div className="bg-white rounded-xl mt-5 sm:rounded-2xl border border-slate-200 shadow-sm p-1 sm:p-2 flex items-center gap-1 sm:gap-2">
        <motion.button
          whileHover={{ scale: 1.05, backgroundColor: "rgb(248 250 252)" }}
          whileTap={{ scale: 0.95 }}
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-1 sm:p-2 rounded-lg sm:rounded-xl text-slate-600 hover:text-slate-900 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150"
        >
          <ChevronLeft className="w-5 h-5" />
        </motion.button>

        <div className="hidden sm:flex gap-1">
          {Array.from({ length: totalPages }, (_, i) => (
            <motion.button
              key={i + 1}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => goToPage(i + 1)}
              className={`px-3 sm:px-4 py-1 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-150 ${
                currentPage === i + 1
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              {i + 1}
            </motion.button>
          ))}
        </div>

        <div className="flex sm:hidden items-center gap-1 px-2">
          <span className="text-xs font-medium text-slate-600">
            {currentPage} of {totalPages}
          </span>
        </div>

        <motion.button
          whileHover={{ scale: 1.05, backgroundColor: "rgb(248 250 252)" }}
          whileTap={{ scale: 0.95 }}
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-1 sm:p-2 rounded-lg sm:rounded-xl text-slate-600 hover:text-slate-900 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-1"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </div>
    </motion.div>
  )
}

export default Pagination

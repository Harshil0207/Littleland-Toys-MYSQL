import { useState, useEffect, useMemo } from 'react'

function usePagination(items = [], itemsPerPage = 10) {
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(false)

  const totalPages = Math.max(Math.ceil(items.length / itemsPerPage), 1)
  const indexOfLast = currentPage * itemsPerPage
  const indexOfFirst = indexOfLast - itemsPerPage
  const currentItems = items.slice(indexOfFirst, indexOfLast)

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
    }
  }

  const goToNextPage = () => {
    goToPage(currentPage + 1)
  }

  const goToPrevPage = () => {
    goToPage(currentPage - 1)
  }

  const goToFirstPage = () => {
    goToPage(1)
  }

  const goToLastPage = () => {
    goToPage(totalPages)
  }

  // Reset to page 1 when items change
  useEffect(() => {
    setCurrentPage(1)
  }, [items.length])

  // Smooth scroll to top when page changes
  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    scrollToTop()
  }, [currentPage])

  const paginationInfo = useMemo(() => ({
    currentPage,
    totalPages,
    totalItems: items.length,
    itemsPerPage,
    hasNextPage: currentPage < totalPages,
    hasPrevPage: currentPage > 1,
    startIndex: indexOfFirst,
    endIndex: indexOfLast - 1,
    showingItems: currentItems.length
  }), [currentPage, totalPages, items.length, itemsPerPage, indexOfFirst, indexOfLast, currentItems.length])

  return {
    currentPage,
    totalPages,
    currentItems,
    loading,
    setLoading,
    goToPage,
    goToNextPage,
    goToPrevPage,
    goToFirstPage,
    goToLastPage,
    paginationInfo
  }
}

export default usePagination

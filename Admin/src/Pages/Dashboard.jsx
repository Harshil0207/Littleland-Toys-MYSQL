import React, { useMemo, useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Filter, Package } from 'lucide-react'
import Pagination from '../Components/Pagination'
import Table from '../Components/Table'
import EditProductModal from '../Components/EditProductModal'
import useProducts from '../hooks/useProducts'
import useCatalog from '../hooks/useCatalog'
import usePagination from '../hooks/usePagination'
import useEditProduct from '../hooks/useEditProduct'
import { Toaster } from 'react-hot-toast'

function Dashboard() {

  const { products, removeProduct } = useProducts()
  const {
    categories,
    subMap,
  } = useCatalog()
  const [filterCategory, setFilterCategory] = useState('')
  const [filterSubcategory, setFilterSubcategory] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const dropdownRef = useRef(null)
  const tableRef = useRef(null)

  // Edit product hook
  const {
    editingId,
    editingData,
    setEditingData,
    editImages,
    editPreviews,
    beginEdit,
    cancelEdit,
    saveEdit,
    onEditImagesChange,
    removePreviewAt
  } = useEditProduct()

  const subsForEditingCategory = useMemo(() => subMap[editingData.categoryId] || [], [subMap, editingData.categoryId])
  const subsForFilter = useMemo(() => subMap[filterCategory] || [], [subMap, filterCategory])

  const filteredProducts = useMemo(() => {
    let list = products
    if (filterCategory) {
      list = list.filter((p) => String(p.categoryId?._id || p.categoryId) === String(filterCategory))
    }
    if (filterSubcategory) {
      list = list.filter((p) => String(p.subcategoryId?._id || p.subcategoryId) === String(filterSubcategory))
    }
    return list
  }, [products, filterCategory, filterSubcategory])

  const {
    currentPage,
    totalPages,
    currentItems: currentProducts,
    goToPage
  } = usePagination(filteredProducts, 10)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Smooth scroll to the table when the page changes
  useEffect(() => {
    if (tableRef.current) {
      tableRef.current.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }, [currentPage])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
        duration: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
    },
  }

  // Table columns configuration
  const tableColumns = [
    {
      key: 'images.0',
      label: '',
      width: 'w-12 sm:w-16',
      render: (item) => (
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 400 }}
          className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-100 rounded-lg sm:rounded-xl overflow-hidden flex items-center justify-center shadow-sm"
        >
          {Array.isArray(item.images) && item.images[0] ? (
            <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" />
          ) : (
            <Package className="w-5 h-5 sm:w-6 sm:h-6 text-slate-400" />
          )}
        </motion.div>
      )
    },
    {
      key: 'title',
      label: 'Product',
      width: 'w-32 sm:w-40 lg:w-200',
      render: (item) => (
        <div>
          <div className="font-medium text-slate-900 text-sm">
            {item.title}
          </div>
          <div className="text-slate-500 text-xs mt-1 line-clamp-2">
            {item.description}
          </div>
        </div>
      )
    },
    {
      key: 'categoryId.age',
      label: 'Category',
      hideOnMobile: true
    },
    {
      key: 'subcategoryId.name',
      label: 'Subcategory',
      hideOnTablet: true
    },
    {
      key: 'price',
      label: 'Price',
      render: (item) => (
        <div className="font-semibold text-slate-900 text-sm">
          ₹{item.price}
        </div>
      )
    }
  ]

  

  const handleDeleteProduct = async (id) => {
    await removeProduct(id)
  }

  return (
      <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
   className="w-full min-h-screen bg-slate-50 p-3 sm:p-5 lg:p-8"
    >
      <Toaster position="top-center" />
      
      {/* Header Section */}
      <motion.div variants={itemVariants} className="mb-6 sm:mb-8">
        <div className="bg-blue-50 rounded-xl sm:rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6">
          <div className="max-w-screen-xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 sm:gap-6">
            {/* Title Section */}
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ type: "spring", stiffness: 400 }}
                className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center shadow-sm"
              >
                <Package className="w-6 h-6 text-slate-700" />
              </motion.div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  Product Management
                </h1>
                <p className="text-slate-600 mt-1 text-sm sm:text-base">
                  Manage and view all your products
                </p>
              </div>
            </div>

            {/* Filter Section */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="relative" ref={dropdownRef}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="bg-slate-900 text-white px-24 sm:px-26 py-2 sm:py-3 rounded-lg sm:rounded-xl flex items-center gap-2 sm:gap-3 hover:bg-slate-800 transition-colors duration-200 shadow-sm font-medium text-sm sm:text-base w-full lg:w-auto justify-center"
                >
                  <Filter className="w-4 h-4" />
                  Filters
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </motion.button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute right-0 mt-2 w-72 sm:w-80 bg-white border border-slate-200 rounded-xl sm:rounded-2xl shadow-xl z-50 overflow-hidden"
                    >
                      <div className="p-4 space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                          <select 
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-slate-300" 
                            value={filterCategory} 
                            onChange={(e) => { setFilterCategory(e.target.value); setFilterSubcategory('') }}
                          >
                            <option value="">All categories</option>
                            {categories.map((c) => <option key={c._id} value={c._id}>{c.age}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Subcategory</label>
                          <select 
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-slate-300" 
                            value={filterSubcategory} 
                            onChange={(e) => setFilterSubcategory(e.target.value)} 
                            disabled={!filterCategory}
                          >
                            <option value="">{filterCategory ? 'All subcategories' : 'Select category first'}</option>
                            {subsForFilter.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
                          </select>
                        </div>
                        <button 
                          className="w-full px-4 py-2 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 transition" 
                          onClick={() => { setFilterCategory(''); setFilterSubcategory(''); setDropdownOpen(false) }}
                        >
                          Reset filters
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Loading State */}
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-xl sm:rounded-2xl shadow-sm p-8 sm:p-12 flex items-center justify-center"
          >
            <div className="flex flex-col items-center justify-center text-slate-600">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-8 h-8 border-2 border-slate-300 border-t-slate-600 rounded-full mb-4"
              />
              <p className="font-medium">Loading products...</p>
            </div>
          </motion.div>
        )}

        {/* Table Section */}
        <Table
          data={currentProducts}
          columns={tableColumns}
          loading={loading}
          emptyMessage="No products found"
          emptyDescription="Try adjusting your filter criteria"
          onEdit={beginEdit}
          onDelete={(product) => handleDeleteProduct(product.id)}
        />
      </AnimatePresence>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        loading={loading}
        totalItems={filteredProducts.length}
        itemsPerPage={10}
      />

      <EditProductModal
        editingId={editingId}
        editingData={editingData}
        setEditingData={setEditingData}
        editPreviews={editPreviews}
        categories={categories}
        subsForEditingCategory={subsForEditingCategory}
        onEditImagesChange={onEditImagesChange}
        removePreviewAt={removePreviewAt}
        saveEdit={saveEdit}
        cancelEdit={cancelEdit}
      />
      </motion.div>
  )
}

export default Dashboard


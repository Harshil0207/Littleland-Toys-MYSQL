import React from 'react'
import { motion } from 'framer-motion'
import { Package, ChevronDown } from 'lucide-react'
import InputBox from './InputBox'

export default function EditProductModal({
  editingId,
  editingData,
  setEditingData,
  editPreviews,
  categories,
  subsForEditingCategory,
  onEditImagesChange,
  removePreviewAt,
  saveEdit,
  cancelEdit
}) {
  if (!editingId) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-md"
        onClick={cancelEdit}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-3xl border border-slate-200/50 bg-white shadow-[0_25px_80px_rgba(2,6,23,0.25)] backdrop-blur-xl"
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-gray-900 via-black to-slate-700 px-8 py-6 border-b border-slate-200/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20"
              >
                <Package className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <h3 className="text-2xl font-bold text-white tracking-tight">Edit Product</h3>
                <p className="text-slate-300 text-sm mt-1">Update product details and images</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.95 }}
              onClick={cancelEdit}
              className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all duration-200"
            >
              <span className="text-xl font-medium">×</span>
            </motion.button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto max-h-[calc(90vh-120px)]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-2"
            >
              <label className="block text-sm font-semibold text-slate-700 mb-2">Product Title</label>
              <InputBox
                label=""
                value={editingData.title}
                onChange={(e) => setEditingData((d) => ({ ...d, title: e.target.value }))}
                className="bg-slate-50/50 border-slate-200 focus:border-slate-400 focus:ring-slate-200"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-2"
            >
              <label className="block text-sm font-semibold text-slate-700 mb-2">Price (₹)</label>
              <InputBox
                label=""
                type="number"
                value={editingData.price}
                onChange={(e) => setEditingData((d) => ({ ...d, price: e.target.value }))}
                className="bg-slate-50/50 border-slate-200 focus:border-slate-400 focus:ring-slate-200"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="md:col-span-2 space-y-2"
            >
              <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
              <textarea
                value={editingData.description}
                onChange={(e) => setEditingData((d) => ({ ...d, description: e.target.value }))}
                rows={6}
                placeholder="Enter full description"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-slate-200 focus:border-slate-400 transition-all duration-200 resize-y min-h-[120px]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="space-y-2"
            >
              <label className="block text-sm font-semibold text-slate-700 mb-2">Category</label>
              <div className="relative group">
                <select
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 appearance-none pr-12 focus:outline-none focus:ring-2 focus:ring-slate-200 focus:border-slate-400 transition-all duration-200 group-hover:border-slate-300"
                  value={editingData.categoryId}
                  onChange={(e) => setEditingData((d) => ({ ...d, categoryId: e.target.value, subcategoryId: '' }))}
                >
                  <option value="">Select category</option>
                  {categories.map((c) => (
                    <option key={c.id || c._id} value={c.id || c._id}>
                      {c.age}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-slate-600 transition-colors">
                  <ChevronDown className="w-5 h-5" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="space-y-2"
            >
              <label className="block text-sm font-semibold text-slate-700 mb-2">Subcategory</label>
              <div className="relative group">
                <select
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/50 appearance-none pr-12 focus:outline-none focus:ring-2 focus:ring-slate-200 focus:border-slate-400 transition-all duration-200 group-hover:border-slate-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  value={editingData.subcategoryId}
                  onChange={(e) => setEditingData((d) => ({ ...d, subcategoryId: e.target.value }))}
                  disabled={!editingData.categoryId}
                >
                  <option value="">Select subcategory</option>
                  {subsForEditingCategory.map((s) => (
                    <option key={s.id || s._id} value={s.id || s._id}>
                      {s.name}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-slate-600 transition-colors">
                  <ChevronDown className="w-5 h-5" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="md:col-span-2 space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Package className="w-4 h-4 text-white" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700">Product Images</label>
                  <p className="text-xs text-slate-500">Upload up to 5 images (max 5)</p>
                </div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                {editPreviews.map((p, i) => (
                  <motion.div
                    key={p.id || p.url}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 * i }}
                    className="relative group rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all duration-200"
                  >
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="absolute top-2 right-2 z-10 w-6 h-6 rounded-full bg-red-500/90 backdrop-blur-sm text-white text-sm hover:bg-red-600 transition-all duration-200 shadow-lg"
                      onClick={() => removePreviewAt(i)}
                    >
                      ×
                    </motion.button>

                    <img src={p.url} alt={p.name || 'img'} className="w-full h-28 object-cover group-hover:scale-105 transition-transform duration-200" />
                  </motion.div>
                ))}
                {(editPreviews.length < 5) && (
                  <motion.label
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 * editPreviews.length }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    htmlFor="edit-images"
                    className="flex flex-col items-center justify-center h-28 rounded-2xl border-2 border-dashed border-slate-300 text-slate-500 hover:border-slate-400 hover:bg-slate-50/50 cursor-pointer transition-all duration-200 group"
                  >
                    <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-slate-200 flex items-center justify-center mb-2 transition-colors">
                      <span className="text-xl font-medium">+</span>
                    </div>
                    <span className="text-xs font-medium">Add Image</span>
                    <input id="edit-images" type="file" multiple accept="image/*" onChange={onEditImagesChange} className="hidden" />
                  </motion.label>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="mt-8 flex gap-4 justify-end border-t border-slate-200/50 pt-6"
          >
            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: "rgb(241 245 249)" }}
              whileTap={{ scale: 0.98 }}
              onClick={cancelEdit}
              className="px-6 py-3 rounded-2xl border border-slate-200 bg-white text-slate-700 font-semibold hover:bg-slate-50 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Cancel
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: "rgb(15 23 42)" }}
              whileTap={{ scale: 0.98 }}
              onClick={() => saveEdit(editingId)}
              className="px-8 py-3 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 text-white font-semibold hover:from-slate-800 hover:to-slate-700 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Save Changes
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

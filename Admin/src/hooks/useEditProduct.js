import { useState } from 'react'
import { updateProduct, getProductById } from '../api/catalogApi' // added getProductById
import toast from 'react-hot-toast'

export default function useEditProduct() {
  const [editingId, setEditingId] = useState(null)
  const [editingData, setEditingData] = useState({
    title: '',
    description: '',
    price: '',
    categoryId: '',
    subcategoryId: ''
  })
  const [editImages, setEditImages] = useState([]) // [{file, id}]
  const [editPreviews, setEditPreviews] = useState([]) // existing: {url, existing:true} | new: {url, id}

  // beginEdit accepts either a product object or an id (string/number).
  // If an id is passed it fetches the product from backend first.
  const beginEdit = async (productOrId) => {
    try {
      let product = productOrId

      // if passed an id, fetch from backend
      if (!product || typeof product === 'string' || typeof product === 'number') {
        const res = await getProductById(productOrId)
        // support backend shapes: { success:true, data: product } or product directly
        product = res?.data ?? res
      }

      if (!product) {
        toast.error('Product not found')
        return
      }

      const toId = (val) => (val && (val._id ?? val.id)) ?? val ?? ''

      setEditingId(toId(product))
      setEditingData({
        title: product.title || '',
        description: product.description || '',
        price: product.price ?? '',
        categoryId: toId(product.categoryId) || '',
        subcategoryId: toId(product.subcategoryId) || '',
      })
      setEditImages([])
      setEditPreviews(Array.isArray(product.images) ? product.images.map((url) => ({ url, existing: true })) : [])
    } catch (e) {
      console.error('beginEdit failed', e)
      toast.error(e?.response?.data?.message || e?.message || 'Failed to load product')
    }
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditImages([])
    setEditPreviews([])
  }

  const saveEdit = async (id) => {
    try {
      // Always use FormData for updates to handle images properly
      const form = new FormData()
      form.append('title', editingData.title)
      form.append('description', editingData.description)
      form.append('price', String(editingData.price))
      if (editingData.categoryId) form.append('categoryId', editingData.categoryId)
      if (editingData.subcategoryId) form.append('subcategoryId', editingData.subcategoryId)

      // Add new images if any
      for (const fileObj of editImages) {
        form.append('images', fileObj.file)
      }

      // Add existing images that should be kept (those without 'id' property are existing)
      const existingImages = editPreviews.filter(preview => preview.existing)
      for (const existingImg of existingImages) {
        form.append('existingImages', existingImg.url)
      }

      const response = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        body: form,
        headers: { Authorization: `Bearer ${localStorage.getItem('authToken') || ''}` }
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Update failed')
      }

      toast.success('Product updated')
      cancelEdit()
      // trigger reload
      window.dispatchEvent(new CustomEvent('products:updated'))
    } catch (e) {
      toast.error(e?.message || 'Update failed')
    }
  }

  const onEditImagesChange = (e) => {
    const chosen = Array.from(e.target.files || [])
    if (chosen.length === 0) return
    const existingNew = editImages || []
    const remainingSlots = Math.max(0, 5 - existingNew.length)
    const limited = chosen.slice(0, remainingSlots)
    const withIds = limited.map((file, idx) => ({ file, id: `${Date.now()}-${idx}` }))
    const merged = [...existingNew, ...withIds]
    setEditImages(merged)
    const newPreviews = withIds.map(({ file, id }) => ({ url: URL.createObjectURL(file), id }))
    setEditPreviews((prev) => ([...prev, ...newPreviews]))
    e.target.value = ''
  }

  const removePreviewAt = (idx) => {
    const target = editPreviews[idx]
    setEditPreviews((prev) => {
      const copy = [...prev]
      // cleanup blob URLs for new previews only
      if (target && target.id && target.url?.startsWith('blob:')) {
        try { URL.revokeObjectURL(target.url) } catch (_e) { }
      }
      copy.splice(idx, 1)
      return copy
    })
    // Remove from editImages only if it's a new image (has id)
    if (target && target.id) {
      setEditImages((arr) => arr.filter((x) => x.id !== target.id))
    }
    // For existing images, they will be filtered out when saving (not included in existingImages)
  }

  return {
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
  }
}

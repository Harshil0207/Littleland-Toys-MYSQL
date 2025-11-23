import { useCallback, useEffect, useMemo, useState } from 'react'
import { createProduct } from '../api/catalogApi'
import toast from 'react-hot-toast'

export default function useProductForm() {
  const [productForm, setProductForm] = useState({
    categoryId: '',
    subcategoryId: '',
    title: '',
    description: '',
    price: '',
    images: [],
  })
  const [imagePreviews, setImagePreviews] = useState([])

  const handleImagesChange = useCallback((e) => {
    const chosen = Array.from(e.target.files || [])
    if (chosen.length === 0) return
    const current = productForm.images || []
    const merged = [...current, ...chosen].slice(0, 5)
    if (merged.length > 5) return toast.error('Max 5 images')
    setProductForm((f) => ({ ...f, images: merged }))
    const previews = merged.map((file) => ({ url: URL.createObjectURL(file), name: file.name }))
    setImagePreviews((prev) => {
      prev.forEach((p) => URL.revokeObjectURL(p.url))
      return previews
    })
    e.target.value = ''
  }, [productForm.images])

  useEffect(() => () => imagePreviews.forEach((p) => URL.revokeObjectURL(p.url)), [])

  const saveProduct = useCallback(async () => {
    const { categoryId, subcategoryId, title, description, price, images } = productForm
    if (!categoryId || !subcategoryId || !title.trim() || !description.trim() || price === '')
      return toast.error('All fields are required')
    if (!images.length) return toast.error('Select up to 5 images')
    try {
      const form = new FormData()
      form.append('categoryId', categoryId)
      form.append('subcategoryId', subcategoryId)
      form.append('title', title.trim())
      form.append('description', description.trim())
      form.append('price', String(price))
      for (const file of images) form.append('images', file)
      await createProduct(form)
      toast.success('Product saved')
      setProductForm({ categoryId: '', subcategoryId: '', title: '', description: '', price: '', images: [] })
      setImagePreviews([])
      // notify others to reload products
      window.dispatchEvent(new CustomEvent('products:updated'))
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Save failed')
    }
  }, [productForm])

  const cancelProduct = useCallback(() => {
    setProductForm({ categoryId: '', subcategoryId: '', title: '', description: '', price: '', images: [] })
    setImagePreviews([])
  }, [])

  return {
    productForm,
    setProductForm,
    imagePreviews,
    handleImagesChange,
    saveProduct,
    cancelProduct,
  }
}



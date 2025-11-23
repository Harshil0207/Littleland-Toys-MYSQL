import { useCallback, useEffect, useState } from 'react'
import { deleteProduct, getProducts } from '../api/catalogApi'
import toast from 'react-hot-toast'

export default function useProducts() {
  const [products, setProducts] = useState([])

  const loadProducts = useCallback(async () => {
    try {
      const res = await getProducts()
      const data = res?.data || res
      setProducts(data || [])
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Failed to load products')
    }
  }, [])

  useEffect(() => { loadProducts() }, [loadProducts])

  useEffect(() => {
    const onUpdated = () => loadProducts()
    window.addEventListener('products:updated', onUpdated)
    return () => window.removeEventListener('products:updated', onUpdated)
  }, [loadProducts])

  const removeProduct = useCallback(async (id) => {
    try {
      await deleteProduct(id)
      toast.success('Product deleted')
      setProducts((prev) => prev.filter((p) => p._id !== id))
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Delete failed')
    }
  }, [])

  return { products, loadProducts, removeProduct }
}



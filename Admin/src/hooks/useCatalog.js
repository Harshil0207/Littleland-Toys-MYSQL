import { useCallback, useEffect, useState } from 'react'
import {
  createCategory,
  getCategories,
  createSubcategory,
  getSubcategoriesByCategory,
} from '../api/catalogApi'
import toast from 'react-hot-toast'

export default function useCatalog() {
  const [categories, setCategories] = useState([])
  const [subMap, setSubMap] = useState({})
  const [newCatAge, setNewCatAge] = useState('')
  const [selectedCatForSub, setSelectedCatForSub] = useState('')
  const [newSubName, setNewSubName] = useState('')

  console.log('%c[useCatalog INIT]', 'color:#4CAF50;font-weight:bold', {
    categories,
    subMap,
  })

  // ---------------------------------------------------------
  // LOAD CATEGORIES
  // ---------------------------------------------------------
  const loadCats = useCallback(async () => {
    console.log('%c[loadCats] → Fetching categories...', 'color:#2196F3')

    try {
      const res = await getCategories()
      const data = res?.data ?? res
      console.log('%c[loadCats] Raw API response:', 'color:#2196F3', data)

      let categoriesList = []
      let subs = []

      if (Array.isArray(data)) {
        categoriesList = data
      } else {
        categoriesList =
          data?.categories ??
          data?.result ??
          data?.data ??
          []

        subs =
          data?.subcategories ??
          data?.subCategories ??
          data?.subCats ??
          []
      }

      console.log('%c[loadCats] Parsed Categories:', 'color:#4CAF50', categoriesList)
      console.log('%c[loadCats] Parsed Subcategories:', 'color:#4CAF50', subs)

      setCategories(categoriesList || [])

      // -------------------------------
      // BUILD SUB MAP
      // -------------------------------
      if (Array.isArray(subs) && subs.length) {
        console.log('%c[loadCats] Building subMap from subs array...', 'color:#FF9800')

        const map = {}
        for (const s of subs) {
          const cid =
            s?.categoryId ??
            s?.CategoryId ??
            s?.category?.id ??
            s?.Category?.id

          const key = String(cid ?? '')
          if (!map[key]) map[key] = []
          map[key].push(s)
        }

        console.log('%c[loadCats] Final SubMap:', 'color:#FFC107', map)
        setSubMap(map)
      } else {
        console.log('%c[loadCats] No direct subs found → fallback to nested', 'color:#FF5722')

        const map = {}
        for (const c of categoriesList) {
          const cId = c?.id ?? c?._id ?? c?.categoryId ?? c?.CategoryId
          const nested = c?.subcategories ?? c?.subCategories ?? c?.subs ?? []
          if (Array.isArray(nested) && nested.length) {
            map[String(cId ?? '')] = nested
          }
        }

        console.log('%c[loadCats] Fallback SubMap:', 'color:#FFC107', map)
        if (Object.keys(map).length) setSubMap(map)
      }
    } catch (e) {
      console.error('%c[loadCats ERROR]', 'color:red;font-weight:bold', e)
      toast.error('Failed to load categories')
    }
  }, [])

  useEffect(() => {
    console.log('%c[useEffect] Loading categories...', 'color:#9C27B0')
    loadCats()
  }, [loadCats])

  // ---------------------------------------------------------
  // CREATE CATEGORY
  // ---------------------------------------------------------
  const createCat = useCallback(
    async () => {
      console.log('%c[createCat] Attempt:', 'color:#009688', newCatAge)

      if (!newCatAge.trim()) {
        console.warn('[createCat] No age entered')
        return toast.error('Age is required')
      }

      const exists = categories.some(
        (c) => String(c.age).trim().toLowerCase() === newCatAge.trim().toLowerCase()
      )

      if (exists) {
        console.warn('[createCat] Category already exists')
        return toast.error('Category already exists')
      }

      try {
        const res = await createCategory(newCatAge.trim())
        console.log('%c[createCat] Success:', 'color:#8BC34A', res)

        toast.success('Category created')
        setNewCatAge('')
        loadCats()
      } catch (e) {
        console.error('%c[createCat ERROR]', 'color:red;font-weight:bold', e)
        toast.error(e?.message || 'Create failed')
      }
    },
    [newCatAge, loadCats, categories]
  )

  // ---------------------------------------------------------
  // LOAD SUBCATEGORIES FOR SELECTED CATEGORY
  // ---------------------------------------------------------
  const loadSubs = useCallback(async (categoryId) => {
    console.log('%c[loadSubs] Category ID →', 'color:#00BCD4', categoryId)

    try {
      const subs = await getSubcategoriesByCategory(categoryId)
      console.log('%c[loadSubs] API returned:', 'color:#00BCD4', subs)

      setSubMap((prev) => {
        const updated = { ...prev, [categoryId]: subs }
        console.log('%c[loadSubs] Updated SubMap:', 'color:#00BCD4', updated)
        return updated
      })
    } catch (e) {
      console.error('%c[loadSubs ERROR]', 'color:red;font-weight:bold', e)
      toast.error("Failed to load subcategories")
    }
  }, [])

  // ---------------------------------------------------------
  // CREATE SUBCATEGORY
  // ---------------------------------------------------------
  const createSub = useCallback(async () => {
    console.log('%c[createSub] Attempt:', 'color:#E91E63', {
      selectedCatForSub,
      newSubName,
    })

    if (!selectedCatForSub) return toast.error("Select category")
    if (!newSubName.trim()) return toast.error("Subcategory name required")

    try {
      await createSubcategory(selectedCatForSub, newSubName.trim())

      console.log('%c[createSub] Success', 'color:#4CAF50')

      toast.success("Subcategory created")
      setNewSubName("")
      loadSubs(selectedCatForSub)
    } catch (e) {
      console.error('%c[createSub ERROR]', 'color:red;font-weight:bold', e)
      toast.error(e?.message || "Create subcategory failed")
    }
  }, [selectedCatForSub, newSubName, loadSubs])

  // ---------------------------------------------------------
  // GET SUBS FOR UI
  // ---------------------------------------------------------
  const getSubsFor = useCallback(
    (categoryId) => {
      console.log('%c[getSubsFor]', 'color:#FF9800', { categoryId, subs: subMap[categoryId] })
      return subMap[categoryId] || []
    },
    [subMap]
  )

  return {
    categories,
    subMap,
    getSubsFor,
    loadCats,
    newCatAge,
    setNewCatAge,
    selectedCatForSub,
    setSelectedCatForSub,
    newSubName,
    setNewSubName,
    createCat,
    createSub,
  }
}

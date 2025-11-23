import React, { useState } from 'react'
import Card from '../Components/Card'
import InputBox from '../Components/InputBox'
import Button from '../Components/Button'
import { Toaster } from 'react-hot-toast'
import useCatalog from '../hooks/useCatalog'
import useProductForm from '../hooks/useProductForm'

function AddProduct() {
  const [activeTab, setActiveTab] = useState('product') // 'product' | 'category'
  const {
    categories,
    subMap,
    newCatAge,
    setNewCatAge,
    selectedCatForSub,
    setSelectedCatForSub,
    newSubName,
    setNewSubName,
    createCat,
    createSub,
  } = useCatalog()

  const {
    productForm,
    setProductForm,
    imagePreviews,
    handleImagesChange,
    saveProduct,
    cancelProduct,
  } = useProductForm()


  return (
    <div className="min-h-[100vh] p-[4%] md:p-[3%] bg-gradient-to-b from-slate-50 to-white space-y-6">
      <Toaster position="top-center" />
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Add Product</h1>
          <p className="text-slate-600 mt-1">Create products and manage categories</p>
        </div>
      </div>

      <Card className="p-[5%] md:p-[3%] rounded-3xl shadow-[0_10px_30px_rgba(2,6,23,0.06)] border border-slate-200 bg-white/90 backdrop-blur">
        <div className="flex gap-2 mb-4">
          <button onClick={() => setActiveTab('product')} className={`px-4 py-2 rounded-xl transition ${activeTab === 'product' ? 'bg-slate-900 text-white' : 'bg-slate-100 hover:bg-slate-200'}`}>Add Product</button>
          <button onClick={() => setActiveTab('category')} className={`px-4 py-2 rounded-xl transition ${activeTab === 'category' ? 'bg-slate-900 text-white' : 'bg-slate-100 hover:bg-slate-200'}`}>Category & Subcategory</button>
        </div>

        {activeTab === 'product' ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Images (max 5)</label>
              {imagePreviews.length === 0 ? (
                <>
                  <label htmlFor="product-images" className="block border border-slate-300 rounded-xl p-6 text-center bg-white hover:bg-slate-50 cursor-pointer">
                    <div className="text-slate-600">Click to choose up to 5 images</div>
                    <div className="text-xs text-slate-500">JPG, PNG, WEBP</div>
                  </label>
                  <input id="product-images" type="file" multiple accept="image/*" onChange={handleImagesChange} className="hidden" />
                </>
              ) : (
                <>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                    {imagePreviews.map((p, idx) => (
                      <div key={idx} className="rounded-lg overflow-hidden border border-slate-200 bg-white shadow-sm">
                        <img src={p.url} alt={p.name} className="w-full h-24 object-cover" />
                      </div>
                    ))}
                    {imagePreviews.length < 5 && (
                      <label htmlFor="product-images" className="flex items-center justify-center h-24 rounded-lg border-2 border-dashed border-slate-300 text-slate-500 hover:bg-slate-50 cursor-pointer">
                        <span className="text-2xl">+</span>
                        <input id="product-images" type="file" multiple accept="image/*" onChange={handleImagesChange} className="hidden" />
                      </label>
                    )}
                  </div>
                </>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <InputBox label="Title" value={productForm.title} onChange={(e) => setProductForm((f) => ({ ...f, title: e.target.value }))} />
              <InputBox label="Price" type="number" value={productForm.price} onChange={(e) => setProductForm((f) => ({ ...f, price: e.target.value }))} />
              <InputBox label="Description" value={productForm.description} onChange={(e) => setProductForm((f) => ({ ...f, description: e.target.value }))} />
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                <div className="relative">
                  <select
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white appearance-none pr-10 focus:outline-none focus:ring-2 focus:ring-slate-300"
                    value={productForm.categoryId}
                    onChange={(e) =>
                      setProductForm((f) => ({
                        ...f,
                        categoryId: e.target.value,
                        subcategoryId: "",
                      }))
                    }
                  >
                    <option value="">Select category</option>
                    {categories.map((c) => (
                      <option key={c.id || c._id} value={c.id || c._id}>
                        {c.age}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">▾</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Subcategory</label>
                <div className="relative">
                  <select
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white appearance-none pr-10 focus:outline-none focus:ring-2 focus:ring-slate-300"
                    value={productForm.subcategoryId}
                    onChange={(e) =>
                      setProductForm((f) => ({
                        ...f,
                        subcategoryId: e.target.value,
                      }))
                    }
                    disabled={!productForm.categoryId}
                  >
                    <option value="">Select subcategory</option>
                    {(subMap[productForm.categoryId] || []).map((s) => (
                      <option key={s.id || s._id} value={s.id || s._id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">▾</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button text="Save" onClick={saveProduct} className="bg-slate-900 text-white px-5 py-3 rounded-2xl hover:bg-slate-800" />
              <Button text="Cancel" onClick={cancelProduct} className="bg-slate-200 px-5 py-3 rounded-2xl hover:bg-slate-300" />
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-end">
              <InputBox label="Category Age" placeholder="e.g. 0-2 Years" value={newCatAge} onChange={(e) => setNewCatAge(e.target.value)} />
              <div className="sm:col-span-2"><Button text="Create Category" onClick={createCat} className="bg-slate-900 text-white px-5 py-3 rounded-2xl hover:bg-slate-800" /></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-end">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                <div className="relative">
                  <select className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white appearance-none pr-10 focus:outline-none focus:ring-2 focus:ring-slate-300" value={selectedCatForSub} onChange={(e) => setSelectedCatForSub(e.target.value)}>
                    <option value="">Select category</option>
                    {categories.map((c) => <option key={c.id || c._id} value={c.id || c._id}>{c.age}</option>)}
                  </select>
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">▾</span>
                </div>
              </div>
              <InputBox label="Subcategory name" placeholder="e.g. Toys or Books" value={newSubName} onChange={(e) => setNewSubName(e.target.value)} />
              <div><Button text="Create Subcategory" onClick={createSub} className="bg-slate-900 text-white px-5 py-3 rounded-2xl hover:bg-slate-800" /></div>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}

export default AddProduct



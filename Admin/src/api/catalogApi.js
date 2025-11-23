import api from "./axios";


// Categories
export const createCategory = async (age) => {
  try {
    const res = await api.post("/categories", { age });
    return res.data;
  } catch (err) {
    if (err.response?.status === 409) {
      // normalize duplicate error for the UI
      throw new Error(err.response.data?.message || "Category already exists");
    }
    // rethrow other errors
    throw err;
  }
};

export const getCategories = async () => {
  const res = await api.get("/categories");
  return res.data;
};


export const createSubcategory = async (categoryId, name) => {
  const res = await api.post(`/subcategories`, {
    categoryId,
    name,
  });
  return res.data;
};

export const getSubcategoriesByCategory = async (categoryId) => {
  const res = await api.get(`/subcategories/category/${categoryId}`);
  return res.data?.data || [];
};

// Products
export const createProduct = async (formData) => {
  const res = await api.post("/products", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const getProducts = async () => {
  const res = await api.get("/products");
  return res.data;
};

export const getProductById = async (id) => {
  const res = await api.get(`/products/${id}`);
  return res.data;
};

export const deleteProduct = async (id) => {
  const res = await api.delete(`/products/${id}`);
  return res.data;
};

export const updateProduct = async (id, updates) => {
  const res = await api.put(`/products/${id}`, updates);
  return res.data;
};



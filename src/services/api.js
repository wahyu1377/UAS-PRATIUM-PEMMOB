const BASE_URL = 'https://dummyjson.com';

export const api = {
  // Get list of all products
  getProducts: async () => {
    try {
      const response = await fetch(`${BASE_URL}/products?limit=100`);
      if (!response.ok) {
        throw new Error('Gagal mengambil data produk dari server');
      }
      const data = await response.json();
      return { success: true, data: data.products };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Get categories list
  getCategories: async () => {
    try {
      const response = await fetch(`${BASE_URL}/products/category-list`);
      if (!response.ok) {
        throw new Error('Gagal mengambil kategori produk');
      }
      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Get products by category
  getProductsByCategory: async (categoryName) => {
    try {
      const response = await fetch(`${BASE_URL}/products/category/${categoryName}`);
      if (!response.ok) {
        throw new Error(`Gagal mengambil produk dengan kategori ${categoryName}`);
      }
      const data = await response.json();
      return { success: true, data: data.products };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  // Search products
  searchProducts: async (query) => {
    try {
      const response = await fetch(`${BASE_URL}/products/search?q=${query}`);
      if (!response.ok) {
        throw new Error(`Gagal mencari produk dengan kata kunci "${query}"`);
      }
      const data = await response.json();
      return { success: true, data: data.products };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
};

import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';
import {
  fetchProductsFromSheet,
  filterProducts,
  paginateProducts,
  getProductBySlug,
  getFeaturedProducts,
  getBestSellerProducts,
  getNewArrivalProducts,
  getProductsByCategory,
} from '../../services/googleSheets';

/**
 * Product Slice - Quản lý state sản phẩm từ Google Sheets
 */
const initialState = {
  // Cache tất cả products từ Google Sheets (fetch 1 lần)
  allProducts: [],
  lastFetch: null,
  
  // Danh sách sản phẩm hiển thị (sau khi filter + paginate)
  products: [],
  loading: false,
  error: null,
  
  // Chi tiết sản phẩm
  currentProduct: null,
  
  // Filters
  filters: {
    category: '',
    brand: '',
    minPrice: '',
    maxPrice: '',
    search: '',
    sortBy: 'name',
    order: 'asc',
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: false,
  },
  
  // Pagination
  pagination: {
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 0,
  },
};

// ==================== ASYNC THUNKS ====================

/**
 * Fetch tất cả products từ Google Sheets (chỉ gọi 1 lần)
 * Cache trong state để filter/paginate trên client
 */
export const fetchAllProducts = createAsyncThunk(
  'products/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const products = await fetchProductsFromSheet();
      return products;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// ==================== SLICE ====================

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    // Update filters và apply filter + pagination
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      state.pagination.page = 1; // Reset về trang 1
      
      // Apply filters locally
      const filtered = filterProducts(state.allProducts, state.filters);
      const paginated = paginateProducts(filtered, state.pagination.page, state.pagination.limit);
      
      state.products = paginated.products;
      state.pagination = paginated.pagination;
    },
    
    // Reset filters
    resetFilters: (state) => {
      state.filters = initialState.filters;
      state.pagination.page = 1;
      
      // Re-paginate với all products
      const paginated = paginateProducts(state.allProducts, 1, state.pagination.limit);
      state.products = paginated.products;
      state.pagination = paginated.pagination;
    },
    
    // Set page
    setPage: (state, action) => {
      state.pagination.page = action.payload;
      
      // Re-paginate
      const filtered = filterProducts(state.allProducts, state.filters);
      const paginated = paginateProducts(filtered, action.payload, state.pagination.limit);
      
      state.products = paginated.products;
      state.pagination = paginated.pagination;
    },
    
    // Set current product by slug
    setCurrentProductBySlug: (state, action) => {
      state.currentProduct = getProductBySlug(state.allProducts, action.payload);
    },
    
    // Clear current product
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    },
    
    // Clear error
    clearError: (state) => {
      state.error = null;
    },
  },
  
  extraReducers: (builder) => {
    builder
      // Fetch all products
      .addCase(fetchAllProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.allProducts = action.payload;
        state.lastFetch = Date.now();
        
        // Initial display (với filters hiện tại)
        const filtered = filterProducts(action.payload, state.filters);
        const paginated = paginateProducts(filtered, state.pagination.page, state.pagination.limit);
        
        state.products = paginated.products;
        state.pagination = paginated.pagination;
      })
      .addCase(fetchAllProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// ==================== EXPORTS ====================

// Actions
export const {
  setFilters,
  resetFilters,
  setPage,
  setCurrentProductBySlug,
  clearCurrentProduct,
  clearError,
} = productSlice.actions;

// Selectors (Base)
export const selectAllProducts = (state) => state.products.allProducts;
export const selectProducts = (state) => state.products.products;
export const selectLoading = (state) => state.products.loading;
export const selectError = (state) => state.products.error;
export const selectCurrentProduct = (state) => state.products.currentProduct;
export const selectFilters = (state) => state.products.filters;
export const selectPagination = (state) => state.products.pagination;
export const selectLastFetch = (state) => state.products.lastFetch;

// Memoized Computed Selectors (Fix re-render issues)
export const selectFeaturedProducts = createSelector(
  [selectAllProducts],
  (allProducts) => getFeaturedProducts(allProducts, 8)
);

export const selectBestSellerProducts = createSelector(
  [selectAllProducts],
  (allProducts) => getBestSellerProducts(allProducts, 8)
);

export const selectNewArrivalProducts = createSelector(
  [selectAllProducts],
  (allProducts) => getNewArrivalProducts(allProducts, 8)
);

export const selectProductsByCategory = (categorySlug) => createSelector(
  [selectAllProducts],
  (allProducts) => getProductsByCategory(allProducts, categorySlug)
);

export const selectRelatedProducts = createSelector(
  [selectAllProducts, selectCurrentProduct],
  (allProducts, currentProduct) => {
    if (!currentProduct) return [];
    
    // Get products cùng category, khác product hiện tại
    return allProducts
      .filter(p => p.category === currentProduct.category && p._id !== currentProduct._id)
      .slice(0, 4);
  }
);

export default productSlice.reducer;
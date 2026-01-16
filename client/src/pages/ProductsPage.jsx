import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams, Link } from 'react-router-dom';
import {
  fetchAllProducts,
  setFilters,
  setPage,
  selectProducts,
  selectLoading,
  selectPagination,
  selectFilters,
  selectAllProducts,
} from '../redux/slices/productSlice';
import { fetchCategories, selectCategories } from '../redux/slices/categorySlice';
import { getUniqueBrands } from '../services/googleSheets';
import ProductCard from '../components/Product/ProductCard';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import EmptyState from '../components/Common/EmptyState';

/**
 * Products Page - Trang danh sách sản phẩm
 * Hiển thị tất cả sản phẩm với filter, search, pagination
 * Data từ Google Sheets
 */
const ProductsPage = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  // Selectors
  const products = useSelector(selectProducts);
  const allProducts = useSelector(selectAllProducts);
  const loading = useSelector(selectLoading);
  const pagination = useSelector(selectPagination);
  const filters = useSelector(selectFilters);
  const categories = useSelector(selectCategories);

  // Get unique brands from all products
  const brands = allProducts.length > 0 ? getUniqueBrands(allProducts) : [];

  // Local search input
  const [searchInput, setSearchInput] = useState(filters.search || '');

  // Sort options
  const sortOptions = [
    { label: 'Tên A-Z', value: 'name-asc' },
    { label: 'Tên Z-A', value: 'name-desc' },
    { label: 'Giá thấp đến cao', value: 'price-asc' },
    { label: 'Giá cao đến thấp', value: 'price-desc' },
    { label: 'Bán chạy nhất', value: 'soldCount-desc' },
    { label: 'Đánh giá cao nhất', value: 'ratings-desc' },
    { label: 'Sản phẩm mới', value: 'newest' },
  ];

  // Fetch data on mount
  useEffect(() => {
    if (allProducts.length === 0) {
      dispatch(fetchAllProducts());
    }
    if (categories.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch, allProducts.length, categories.length]);

  // Apply filters from URL on mount
  useEffect(() => {
    const category = searchParams.get('category') || '';
    const brand = searchParams.get('brand') || '';
    const search = searchParams.get('search') || '';
    const sortBy = searchParams.get('sortBy') || 'name';
    const order = searchParams.get('order') || 'asc';
    const page = parseInt(searchParams.get('page') || '1');

    // Parse sort
    const sortOption = searchParams.get('sort');
    let finalSortBy = sortBy;
    let finalOrder = order;
    
    if (sortOption) {
      const [sort, ord] = sortOption.split('-');
      finalSortBy = sort;
      finalOrder = ord;
    }

    if (search) setSearchInput(search);

    dispatch(setFilters({
      category,
      brand,
      search,
      sortBy: finalSortBy,
      order: finalOrder,
    }));

    if (page !== pagination.page) {
      dispatch(setPage(page));
    }
  }, []); // Only on mount

  // Update URL when filters change
  useEffect(() => {
    const params = {};
    
    if (filters.category) params.category = filters.category;
    if (filters.brand) params.brand = filters.brand;
    if (filters.search) params.search = filters.search;
    if (filters.sortBy !== 'name' || filters.order !== 'asc') {
      params.sort = `${filters.sortBy}-${filters.order}`;
    }
    if (pagination.page > 1) params.page = pagination.page;

    setSearchParams(params, { replace: true });
  }, [filters, pagination.page]);

  // Handle filter change
  const handleFilterChange = (key, value) => {
    dispatch(setFilters({ [key]: value }));
  };

  // Handle sort change
  const handleSortChange = (sortValue) => {
    const [sortBy, order] = sortValue.split('-');
    dispatch(setFilters({ sortBy, order }));
  };

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(setFilters({ search: searchInput }));
  };

  // Handle page change
  const handlePageChange = (page) => {
    dispatch(setPage(page));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Clear filters
  const handleClearFilters = () => {
    setSearchInput('');
    dispatch(setFilters({
      category: '',
      brand: '',
      search: '',
      minPrice: '',
      maxPrice: '',
      sortBy: 'name',
      order: 'asc',
    }));
  };

  // Get active filter count
  const activeFilterCount = [
    filters.category,
    filters.brand,
    filters.search,
    filters.minPrice,
    filters.maxPrice,
  ].filter(Boolean).length;

  if (loading && allProducts.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner text="Đang tải sản phẩm..." />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
          Sản Phẩm
        </h1>
        <p className="text-gray-600">
          Khám phá các sản phẩm bếp cao cấp nhập khẩu chính hãng
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            {/* Search */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="font-semibold text-lg mb-4">Tìm kiếm</h3>
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Tìm sản phẩm..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-2 text-gray-400 hover:text-blue-600"
                  >
                    🔍
                  </button>
                </div>
              </form>
            </div>

            {/* Category Filter */}
            {categories.length > 0 && (
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold text-lg mb-4">Danh mục</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => handleFilterChange('category', '')}
                    className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      filters.category === ''
                        ? 'bg-blue-600 text-white'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    Tất cả
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category._id}
                      onClick={() => handleFilterChange('category', category.slug)}
                      className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        filters.category === category.slug
                          ? 'bg-blue-600 text-white'
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      <span className="mr-2">{category.icon}</span>
                      {category.nameVi}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Brand Filter */}
            {brands.length > 0 && (
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold text-lg mb-4">Thương hiệu</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => handleFilterChange('brand', '')}
                    className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      filters.brand === ''
                        ? 'bg-blue-600 text-white'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    Tất cả
                  </button>
                  {brands.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => handleFilterChange('brand', brand)}
                      className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        filters.brand === brand
                          ? 'bg-blue-600 text-white'
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Clear Filters */}
            {activeFilterCount > 0 && (
              <button
                onClick={handleClearFilters}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 rounded-lg font-medium transition-colors"
              >
                Xóa bộ lọc ({activeFilterCount})
              </button>
            )}
          </div>
        </div>

        {/* Products Grid */}
        <div className="lg:col-span-3">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 bg-white p-4 rounded-lg shadow-sm">
            <div className="text-gray-600">
              Hiển thị <span className="font-semibold">{products.length}</span> trong tổng số{' '}
              <span className="font-semibold">{pagination.total}</span> sản phẩm
            </div>
            <div className="flex items-center gap-2">
              <label className="text-gray-600 text-sm">Sắp xếp:</label>
              <select
                value={`${filters.sortBy}-${filters.order}`}
                onChange={(e) => handleSortChange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Products */}
          {products.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <div className="flex justify-center items-center gap-2">
                  <button
                    onClick={() => handlePageChange(pagination.page - 1)}
                    disabled={pagination.page === 1}
                    className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors"
                  >
                    ← Trước
                  </button>
                  
                  <div className="flex gap-1">
                    {[...Array(pagination.totalPages)].map((_, index) => {
                      const page = index + 1;
                      // Show first, last, current, and pages around current
                      if (
                        page === 1 ||
                        page === pagination.totalPages ||
                        (page >= pagination.page - 1 && page <= pagination.page + 1)
                      ) {
                        return (
                          <button
                            key={page}
                            onClick={() => handlePageChange(page)}
                            className={`px-4 py-2 rounded-lg ${
                              page === pagination.page
                                ? 'bg-blue-600 text-white'
                                : 'border border-gray-300 hover:bg-gray-100'
                            }`}
                          >
                            {page}
                          </button>
                        );
                      } else if (page === pagination.page - 2 || page === pagination.page + 2) {
                        return <span key={page} className="px-2">...</span>;
                      }
                      return null;
                    })}
                  </div>

                  <button
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={pagination.page === pagination.totalPages}
                    className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors"
                  >
                    Sau →
                  </button>
                </div>
              )}
            </>
          ) : (
            <EmptyState 
              icon="🔍" 
              title="Không tìm thấy sản phẩm"
              message="Thử thay đổi bộ lọc hoặc tìm kiếm với từ khóa khác"
              action={
                activeFilterCount > 0 ? (
                  <button
                    onClick={handleClearFilters}
                    className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Xóa bộ lọc
                  </button>
                ) : null
              }
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;

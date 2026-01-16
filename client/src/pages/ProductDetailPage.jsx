import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchAllProducts,
  setCurrentProductBySlug,
  clearCurrentProduct,
  selectCurrentProduct,
  selectRelatedProducts,
  selectLoading,
  selectAllProducts,
} from '../redux/slices/productSlice';
import { formatPrice } from '../utils/helpers';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import ProductCard from '../components/Product/ProductCard';
import OrderModal from '../components/OrderModal';

/**
 * ProductDetailPage - Trang chi tiết sản phẩm
 * Get data từ Redux cache (Google Sheets)
 */
const ProductDetailPage = () => {
  const { slug } = useParams();
  const dispatch = useDispatch();

  // Redux state
  const product = useSelector(selectCurrentProduct);
  const relatedProducts = useSelector(selectRelatedProducts);
  const loading = useSelector(selectLoading);
  const allProducts = useSelector(selectAllProducts);

  // Local state
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [orderModalOpen, setOrderModalOpen] = useState(false);

  // Combine images and videos into one media array
  const mediaItems = [
    ...(product?.images || []),
    ...(product?.videos || []),
  ];

  // Fetch all products nếu chưa có
  useEffect(() => {
    if (allProducts.length === 0) {
      dispatch(fetchAllProducts());
    }
  }, [dispatch, allProducts.length]);

  // Get product by slug khi data đã load
  useEffect(() => {
    if (allProducts.length > 0) {
      dispatch(setCurrentProductBySlug(slug));
    }
  }, [dispatch, slug, allProducts.length]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [dispatch]);

  // Scroll to top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (loading && allProducts.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner text="Đang tải sản phẩm..." />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Không tìm thấy sản phẩm
        </h1>
        <p className="text-gray-600 mb-8">
          Sản phẩm bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.
        </p>
        <Link
          to="/products"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          ← Quay lại danh sách sản phẩm
        </Link>
      </div>
    );
  }

  const currentImage = product.images?.[selectedImageIndex] || product.images?.[0];
  const currentMedia = mediaItems[selectedImageIndex] || mediaItems[0];
  const discount = product.discount || 0;
  const hasDiscount = discount > 0 && product.originalPrice > product.price;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-8 text-sm text-gray-600">
        <Link to="/" className="hover:text-blue-600">Trang chủ</Link>
        <span className="mx-2">/</span>
        <Link to="/products" className="hover:text-blue-600">Sản phẩm</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-800">{product.name}</span>
      </nav>

      {/* Product Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Images & Videos */}
        <div>
          {/* Main Media Display */}
          <div className="aspect-square bg-white rounded-lg shadow-lg overflow-hidden mb-4">
            {currentMedia?.type === 'video' ? (
              <div className="w-full h-full">
                <iframe
                  src={currentMedia.url}
                  className="w-full h-full"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  title={currentMedia.alt}
                />
              </div>
            ) : (
              <img
                src={currentMedia?.url || 'https://via.placeholder.com/800x800/CCCCCC/666666?text=No+Image'}
                alt={currentMedia?.alt || product.name}
                className="w-full h-full object-contain"
              />
            )}
          </div>
          
          {/* Thumbnails - Ảnh và Video nhỏ ở dưới */}
          {mediaItems && mediaItems.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {mediaItems.map((media, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all hover:scale-105 ${
                    index === selectedImageIndex
                      ? 'border-blue-600 ring-2 ring-blue-200'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  {media.type === 'video' ? (
                    <>
                      {/* Video thumbnail với icon play */}
                      <div className="w-full h-full bg-black flex items-center justify-center">
                        <svg
                          className="w-10 h-10 text-white opacity-80"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                        </svg>
                      </div>
                      <div className="absolute bottom-1 right-1 bg-red-600 text-white text-xs px-1.5 py-0.5 rounded">
                        VIDEO
                      </div>
                    </>
                  ) : (
                    <img
                      src={media.url}
                      alt={media.alt || `Ảnh ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-4">
            {product.isFeatured && (
              <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                ⭐ Nổi bật
              </span>
            )}
            {product.isNewArrival && (
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                🆕 Mới về
              </span>
            )}
            {product.isBestSeller && (
              <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                🔥 Bán chạy
              </span>
            )}
          </div>

          <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            {product.name}
          </h1>

          {/* Rating */}
          {product.ratings > 0 && (
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center">
                <span className="text-yellow-500 text-2xl">★</span>
                <span className="ml-1 text-lg font-semibold">{product.ratings.toFixed(1)}</span>
              </div>
              <span className="text-gray-600">
                ({product.numOfReviews} đánh giá)
              </span>
              <span className="text-gray-600">
                | Đã bán: {product.soldCount}
              </span>
            </div>
          )}

          {/* Price */}
          <div className="mb-6">
            <div className="flex items-baseline gap-4 mb-2">
              <span className="text-4xl font-bold text-blue-600">
                {formatPrice(product.price)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-2xl text-gray-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold">
                    -{discount}%
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Short Description */}
          {product.shortDescription && (
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              {product.shortDescription}
            </p>
          )}

          {/* Quick Info */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6 space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-gray-600 w-32">Thương hiệu:</span>
              <span className="font-semibold">{product.brand}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gray-600 w-32">Mã SKU:</span>
              <span className="font-mono text-sm">{product.sku}</span>
            </div>
            {product.specs?.origin && (
              <div className="flex items-center gap-3">
                <span className="text-gray-600 w-32">Xuất xứ:</span>
                <span className="font-semibold">{product.specs.origin}</span>
              </div>
            )}
            {product.specs?.warranty && (
              <div className="flex items-center gap-3">
                <span className="text-gray-600 w-32">Bảo hành:</span>
                <span className="font-semibold">{product.specs.warranty}</span>
              </div>
            )}
            <div className="flex items-center gap-3">
              <span className="text-gray-600 w-32">Tình trạng:</span>
              <span className={`font-semibold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {product.stock > 0 ? `Còn hàng (${product.stock})` : 'Hết hàng'}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setOrderModalOpen(true)}
              disabled={product.stock === 0}
              className="flex-1 bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              📞 Đặt hàng ngay
            </button>
            <a
              href="tel:0905805468"
              className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-700 transition-colors"
            >
              ☎️ Gọi tư vấn
            </a>
          </div>

          {/* Guarantees */}
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <span className="text-green-600 text-xl">✓</span>
              <span className="text-gray-700">100% hàng chính hãng, có tem nhận diện</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-green-600 text-xl">✓</span>
              <span className="text-gray-700">Bảo hành chính hãng toàn quốc</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-green-600 text-xl">✓</span>
              <span className="text-gray-700">Miễn phí vận chuyển đơn hàng trên 5 triệu</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-green-600 text-xl">✓</span>
              <span className="text-gray-700">Đổi trả trong 7 ngày nếu có lỗi từ nhà sản xuất</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
        {/* Description */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-4 border-b">
            Mô Tả Sản Phẩm
          </h2>
          <div className="prose max-w-none text-gray-700 leading-relaxed">
            {product.description}
          </div>
        </div>

        {/* Specifications */}
        {product.specs && Object.keys(product.specs).length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-4 border-b">
              Thông Số Kỹ Thuật
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.specs.power && (
                <div className="flex gap-4 py-3 border-b">
                  <span className="text-gray-600 w-40">Công suất:</span>
                  <span className="font-semibold">{product.specs.power}</span>
                </div>
              )}
              {product.specs.material && (
                <div className="flex gap-4 py-3 border-b">
                  <span className="text-gray-600 w-40">Chất liệu:</span>
                  <span className="font-semibold">{product.specs.material}</span>
                </div>
              )}
              {product.specs.size && (
                <div className="flex gap-4 py-3 border-b">
                  <span className="text-gray-600 w-40">Kích thước:</span>
                  <span className="font-semibold">{product.specs.size}</span>
                </div>
              )}
              {product.specs.weight && (
                <div className="flex gap-4 py-3 border-b">
                  <span className="text-gray-600 w-40">Trọng lượng:</span>
                  <span className="font-semibold">{product.specs.weight}</span>
                </div>
              )}
              {product.specs.numberOfBurners && (
                <div className="flex gap-4 py-3 border-b">
                  <span className="text-gray-600 w-40">Số đầu bếp:</span>
                  <span className="font-semibold">{product.specs.numberOfBurners}</span>
                </div>
              )}
            </div>

            {/* Features */}
            {product.specs.features && product.specs.features.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold text-lg mb-4">Tính năng nổi bật:</h3>
                <ul className="space-y-2">
                  {product.specs.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-blue-600 mt-1">▪</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Safety Features */}
            {product.specs.safetyFeatures && product.specs.safetyFeatures.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold text-lg mb-4">Tính năng an toàn:</h3>
                <ul className="space-y-2">
                  {product.specs.safetyFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-green-600 mt-1">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mb-16">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-8">
            Sản Phẩm Liên Quan
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct._id} product={relatedProduct} />
            ))}
          </div>
        </div>
      )}

      {/* Order Modal */}
      {orderModalOpen && (
        <OrderModal
          product={product}
          onClose={() => setOrderModalOpen(false)}
        />
      )}
    </div>
  );
};

export default ProductDetailPage;

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiMenu, FiX } from 'react-icons/fi';

/**
 * Header Component - Header và Navigation (Simplified - No Auth/Cart)
 */
const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
      setSearchQuery('');
    }
  };

  const navItems = [
    { name: 'Trang chủ', path: '/' },
    { name: 'Giới thiệu', path: '/about' },
    { name: 'Dịch vụ', path: '/services' },
    { name: 'Liên hệ', path: '/contact' },
    { name: 'Chính sách bán hàng', path: '/policies' },
    { name: 'Sản phẩm', path: '/products' },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-primary-500 text-white py-2">
        <div className="container-custom flex justify-between items-center text-sm">
          <p>🔥 Miễn phí vận chuyển cho đơn hàng trên 5.000.000đ</p>
          <div className="flex gap-4">
            <a href="tel:0905805468" className="hover:underline">
              Hotline: 0905 805 468
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container-custom py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold text-primary-500">
              🔥 TheGioiBep<span className="text-secondary-700">NhapKhau</span>
            </div>
          </Link>

          {/* Search Bar - Desktop */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-xl"
          >
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field rounded-r-none"
            />
            <button
              type="submit"
              className="btn-primary rounded-l-none px-6"
            >
              <FiSearch size={20} />
            </button>
          </form>

          {/* Icons */}
          <div className="flex items-center gap-4">
            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2"
            >
              {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Search Bar - Mobile */}
        <form onSubmit={handleSearch} className="md:hidden mt-4 flex">
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field rounded-r-none"
          />
          <button type="submit" className="btn-primary rounded-l-none px-6">
            <FiSearch size={20} />
          </button>
        </form>
      </div>

      {/* Navigation Bar */}
      <nav className="bg-secondary-50 border-t">
        <div className="container-custom">
          <ul className="hidden md:flex items-center gap-8 py-3">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="font-medium hover:text-primary-500 transition-colors"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <ul className="md:hidden py-4 space-y-2">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="block py-2 hover:text-primary-500"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;

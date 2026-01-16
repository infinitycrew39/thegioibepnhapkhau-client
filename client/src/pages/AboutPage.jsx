/**
 * AboutPage - Trang Giới thiệu
 */
const AboutPage = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
          Giới Thiệu Về Chúng Tôi
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Chuyên cung cấp các sản phẩm bếp nhập khẩu chính hãng, 
          uy tín hàng đầu Việt Nam
        </p>
      </div>

      {/* Story Section */}
      <div className="grid lg:grid-cols-2 gap-12 mb-16">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-gray-800">
            Câu Chuyện Của Chúng Tôi
          </h2>
          <p className="text-gray-600 leading-relaxed">
            <strong>Thế Giới Bếp Nhập Khẩu</strong> được thành lập với sứ mệnh mang đến 
            những sản phẩm bếp cao cấp, hiện đại nhất từ các thương hiệu hàng đầu thế giới 
            như Bosch, Electrolux, Rinnai, Hafele...
          </p>
          <p className="text-gray-600 leading-relaxed">
            Với hơn 10 năm kinh nghiệm trong ngành, chúng tôi tự hào là đối tác tin cậy 
            của hàng nghìn gia đình Việt Nam, cung cấp các giải pháp bếp thông minh, 
            an toàn và tiết kiệm năng lượng.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Chúng tôi cam kết 100% sản phẩm chính hãng, có tem nhãn đầy đủ, 
            bảo hành chính hãng từ nhà sản xuất.
          </p>
        </div>
        <div className="bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="text-center p-12">
            <div className="text-8xl mb-4">🏢</div>
            <p className="text-gray-600">Hình ảnh showroom của chúng tôi</p>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
          Giá Trị Cốt Lõi
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <div className="text-5xl mb-4">✅</div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Chất Lượng
            </h3>
            <p className="text-gray-600">
              100% sản phẩm chính hãng, nhập khẩu trực tiếp từ các nhà sản xuất
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <div className="text-5xl mb-4">🤝</div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Uy Tín
            </h3>
            <p className="text-gray-600">
              Hơn 10 năm kinh nghiệm, phục vụ hàng nghìn khách hàng hài lòng
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <div className="text-5xl mb-4">💰</div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Giá Tốt
            </h3>
            <p className="text-gray-600">
              Giá cả cạnh tranh nhất thị trường, nhiều chương trình ưu đãi
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-12 text-white">
        <h2 className="text-3xl font-bold text-center mb-12">
          Con Số Ấn Tượng
        </h2>
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-5xl font-bold mb-2">10+</div>
            <p className="text-blue-100">Năm kinh nghiệm</p>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2">5000+</div>
            <p className="text-blue-100">Khách hàng hài lòng</p>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2">500+</div>
            <p className="text-blue-100">Sản phẩm đa dạng</p>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2">98%</div>
            <p className="text-blue-100">Khách hàng quay lại</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

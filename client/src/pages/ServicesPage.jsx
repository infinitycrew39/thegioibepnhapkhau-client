/**
 * ServicesPage - Trang Dịch vụ
 */
const ServicesPage = () => {
  const services = [
    {
      icon: '🛠️',
      title: 'Tư Vấn Miễn Phí',
      description: 'Đội ngũ chuyên gia tư vấn nhiệt tình, giúp bạn chọn sản phẩm phù hợp nhất với nhu cầu và ngân sách.',
      features: [
        'Tư vấn qua điện thoại, Zalo, Facebook',
        'Tư vấn trực tiếp tại showroom',
        'Khảo sát thực tế tại nhà',
      ],
    },
    {
      icon: '🚚',
      title: 'Giao Hàng & Lắp Đặt',
      description: 'Dịch vụ giao hàng nhanh chóng, lắp đặt chuyên nghiệp, đảm bảo sản phẩm hoạt động tốt nhất.',
      features: [
        'Giao hàng toàn quốc',
        'Miễn phí lắp đặt trong nội thành',
        'Nhân viên kỹ thuật chuyên nghiệp',
        'Hướng dẫn sử dụng chi tiết',
      ],
    },
    {
      icon: '🛡️',
      title: 'Bảo Hành Chính Hãng',
      description: 'Tất cả sản phẩm được bảo hành chính hãng từ nhà sản xuất, hỗ trợ nhanh chóng khi có sự cố.',
      features: [
        'Bảo hành 1-5 năm tùy sản phẩm',
        'Trung tâm bảo hành toàn quốc',
        'Đổi mới nếu lỗi NSX trong 7 ngày',
        'Hỗ trợ kỹ thuật miễn phí',
      ],
    },
    {
      icon: '🔧',
      title: 'Bảo Trì & Sửa Chữa',
      description: 'Dịch vụ bảo trì định kỳ, sửa chữa nhanh chóng giúp sản phẩm luôn hoạt động hiệu quả.',
      features: [
        'Bảo trì định kỳ 6 tháng/lần',
        'Sửa chữa tận nhà',
        'Linh kiện chính hãng',
        'Giá cả minh bạch',
      ],
    },
    {
      icon: '💳',
      title: 'Thanh Toán Linh Hoạt',
      description: 'Nhiều hình thức thanh toán tiện lợi, hỗ trợ trả góp 0% lãi suất.',
      features: [
        'Thanh toán tiền mặt',
        'Chuyển khoản ngân hàng',
        'Thanh toán qua thẻ',
        'Trả góp 0% qua thẻ tín dụng',
      ],
    },
    {
      icon: '🎁',
      title: 'Ưu Đãi & Khuyến Mãi',
      description: 'Thường xuyên có các chương trình khuyến mãi hấp dẫn cho khách hàng.',
      features: [
        'Giảm giá đến 50% các dịp lễ',
        'Quà tặng kèm theo',
        'Tích điểm đổi quà',
        'Ưu đãi khách hàng thân thiết',
      ],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
          Dịch Vụ Của Chúng Tôi
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Chúng tôi cung cấp dịch vụ toàn diện từ tư vấn, giao hàng, 
          lắp đặt đến bảo hành và bảo trì sản phẩm
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="text-6xl mb-4">{service.icon}</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              {service.title}
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              {service.description}
            </p>
            <ul className="space-y-2">
              {service.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-12 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">
          Bạn Cần Tư Vấn Thêm?
        </h2>
        <p className="text-xl text-blue-100 mb-8">
          Liên hệ với chúng tôi để được hỗ trợ tốt nhất
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="tel:0905805468"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            📞 Gọi ngay: 0905 805 468
          </a>
          <a
            href="/contact"
            className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors border-2 border-white"
          >
            ✉️ Liên hệ qua form
          </a>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;

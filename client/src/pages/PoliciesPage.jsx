/**
 * PoliciesPage - Trang Chính sách bán hàng
 */
const PoliciesPage = () => {
  const policies = [
    {
      title: 'Chính Sách Bán Hàng',
      icon: '📋',
      content: [
        {
          subtitle: '1. Giá cả và Thanh toán',
          points: [
            'Giá sản phẩm đã bao gồm VAT',
            'Giá có thể thay đổi tùy thời điểm khuyến mãi',
            'Chấp nhận thanh toán: Tiền mặt, chuyển khoản, thẻ tín dụng',
            'Hỗ trợ trả góp 0% lãi suất qua thẻ tín dụng',
          ],
        },
        {
          subtitle: '2. Giao Hàng',
          points: [
            'Giao hàng toàn quốc',
            'Miễn phí giao hàng nội thành cho đơn hàng từ 5.000.000đ',
            'Thời gian giao hàng: 1-3 ngày (nội thành), 3-7 ngày (tỉnh)',
            'Nhân viên giao hàng sẽ liên hệ trước 30 phút',
          ],
        },
      ],
    },
    {
      title: 'Chính Sách Bảo Hành',
      icon: '🛡️',
      content: [
        {
          subtitle: '1. Thời Gian Bảo Hành',
          points: [
            'Bảo hành chính hãng từ nhà sản xuất: 1-5 năm tùy sản phẩm',
            'Bảo hành linh kiện: 12 tháng',
            'Bảo hành dịch vụ lắp đặt: 6 tháng',
          ],
        },
        {
          subtitle: '2. Điều Kiện Bảo Hành',
          points: [
            'Sản phẩm còn trong thời gian bảo hành',
            'Có phiếu bảo hành và hóa đơn mua hàng',
            'Lỗi do nhà sản xuất, không do người dùng',
            'Tem bảo hành còn nguyên vẹn',
          ],
        },
        {
          subtitle: '3. Không Bảo Hành',
          points: [
            'Sản phẩm bị rơi vỡ, va đập',
            'Sản phẩm bị cháy nổ do sử dụng sai',
            'Sản phẩm bị ngấm nước',
            'Tự ý sửa chữa, thay đổi cấu trúc',
          ],
        },
      ],
    },
    {
      title: 'Chính Sách Đổi Trả',
      icon: '🔄',
      content: [
        {
          subtitle: '1. Điều Kiện Đổi Trả',
          points: [
            'Trong vòng 7 ngày kể từ ngày nhận hàng',
            'Sản phẩm còn nguyên vẹn, chưa qua sử dụng',
            'Còn đầy đủ hộp, phụ kiện, tem nhãn',
            'Có hóa đơn mua hàng',
          ],
        },
        {
          subtitle: '2. Trường Hợp Được Đổi/Trả',
          points: [
            'Sản phẩm bị lỗi do nhà sản xuất',
            'Giao nhầm sản phẩm, thiếu phụ kiện',
            'Sản phẩm không đúng mô tả',
            'Sản phẩm bị hư hỏng trong quá trình vận chuyển',
          ],
        },
        {
          subtitle: '3. Quy Trình Đổi Trả',
          points: [
            'Liên hệ hotline: 0905 805 468',
            'Gửi hình ảnh và mô tả vấn đề',
            'Nhân viên xác nhận và hẹn lịch',
            'Đổi sản phẩm mới hoặc hoàn tiền trong 7-14 ngày',
          ],
        },
      ],
    },
    {
      title: 'Chính Sách Bảo Mật',
      icon: '🔒',
      content: [
        {
          subtitle: '1. Thu Thập Thông Tin',
          points: [
            'Chúng tôi thu thập: Họ tên, SĐT, Email, Địa chỉ',
            'Mục đích: Xử lý đơn hàng và chăm sóc khách hàng',
            'Thông tin được mã hóa và bảo mật',
          ],
        },
        {
          subtitle: '2. Sử Dụng Thông Tin',
          points: [
            'Xử lý và giao hàng',
            'Gửi thông báo về đơn hàng',
            'Chăm sóc khách hàng',
            'Gửi tin khuyến mãi (nếu đồng ý)',
          ],
        },
        {
          subtitle: '3. Bảo Vệ Thông Tin',
          points: [
            'Không chia sẻ thông tin cho bên thứ ba',
            'Hệ thống bảo mật SSL',
            'Khách hàng có quyền yêu cầu xóa thông tin',
          ],
        },
      ],
    },
    {
      title: 'Chính Sách Khuyến Mãi',
      icon: '🎁',
      content: [
        {
          subtitle: '1. Điều Kiện Áp Dụng',
          points: [
            'Khuyến mãi áp dụng theo thời gian quy định',
            'Không áp dụng đồng thời nhiều chương trình',
            'Không áp dụng cho sản phẩm đang giảm giá',
            'Số lượng có hạn',
          ],
        },
        {
          subtitle: '2. Các Chương Trình Thường Xuyên',
          points: [
            'Giảm giá dịp lễ, Tết: 20-50%',
            'Mua 2 tặng 1 phụ kiện',
            'Tích điểm đổi quà',
            'Ưu đãi khách hàng thân thiết',
          ],
        },
      ],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
          Chính Sách Bán Hàng
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Cam kết mang đến dịch vụ tốt nhất cho khách hàng
        </p>
      </div>

      {/* Policies Content */}
      <div className="space-y-12">
        {policies.map((policy, index) => (
          <div key={index} className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="text-5xl">{policy.icon}</div>
              <h2 className="text-3xl font-bold text-gray-800">
                {policy.title}
              </h2>
            </div>

            <div className="space-y-6">
              {policy.content.map((section, idx) => (
                <div key={idx}>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">
                    {section.subtitle}
                  </h3>
                  <ul className="space-y-2 ml-4">
                    {section.points.map((point, pointIdx) => (
                      <li key={pointIdx} className="flex items-start gap-3">
                        <span className="text-blue-600 mt-1 flex-shrink-0">✓</span>
                        <span className="text-gray-700">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Contact CTA */}
      <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-12 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">
          Cần Hỗ Trợ Thêm?
        </h2>
        <p className="text-xl text-blue-100 mb-8">
          Liên hệ với chúng tôi để được giải đáp mọi thắc mắc
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="tel:0905805468"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            📞 Hotline: 0905 805 468
          </a>
          <a
            href="/contact"
            className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors border-2 border-white"
          >
            ✉️ Liên hệ
          </a>
        </div>
      </div>
    </div>
  );
};

export default PoliciesPage;

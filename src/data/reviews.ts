export interface Review {
  id: string;
  name: string;
  city: string;
  avatarLetter: string;
  avatarColor: string;
  productModel: 'G7Pro' | 'T1Pro' | 'K7';
  rating: number;
  date: string;
  verified: boolean;
  comment: string;
  tag: string;
  helpfulCount: number;
}

export interface ReviewStats {
  totalSold: number;
  totalReviews: number;
  averageRating: number;
  fiveStarPercent: number;
  fourStarPercent: number;
  recommendPercent: number;
}

export const REVIEW_STATS: ReviewStats = {
  totalSold: 1528,
  totalReviews: 1486,
  averageRating: 4.9,
  fiveStarPercent: 96,
  fourStarPercent: 4,
  recommendPercent: 99.4,
};

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Nguyễn Tiến Dũng',
    city: 'Hà Đông, Hà Nội',
    avatarLetter: 'D',
    avatarColor: 'bg-blue-600',
    productModel: 'G7Pro',
    rating: 5,
    date: 'Hôm qua lúc 19:42',
    verified: true,
    comment: 'Phòng khách nhà mình 22m² mùa hè này nắng hắt kinh khủng. Mua em G7Pro này về cắm điện 10 phút là cả phòng mát rười rượi luôn! Gió thổi rất sâu, không bị buốt đầu như quạt hơi nước. Ống thoát khí nóng lắp vào cửa sổ kéo dễ dàng. Rất hài lòng!',
    tag: 'Làm lạnh cực nhanh 6000 BTU',
    helpfulCount: 38
  },
  {
    id: 'rev-2',
    name: 'Trần Thị Thu Thảo',
    city: 'Quận 7, TP. Hồ Chí Minh',
    avatarLetter: 'T',
    avatarColor: 'bg-emerald-600',
    productModel: 'T1Pro',
    rating: 5,
    date: '2 ngày trước',
    verified: true,
    comment: 'Nhà mình thuê chung cư không được đục tường lắp máy lạnh cục nóng ngoài ban công. Tìm hiểu kỹ rồi chốt T1Pro màu trắng ngọc trai, nhìn sang xịn dã man. Tiếng máy chạy rất êm, ban đêm bật chế độ sleep bé con ngủ ngon lành. Tiền điện tháng vừa rồi chỉ tăng khoảng 120k.',
    tag: 'Êm ái · Đẹp tinh tế',
    helpfulCount: 29
  },
  {
    id: 'rev-3',
    name: 'Lê Hoàng Nam (Sinh viên Bách Khoa)',
    city: 'Hai Bà Trưng, Hà Nội',
    avatarLetter: 'N',
    avatarColor: 'bg-amber-600',
    productModel: 'K7',
    rating: 5,
    date: '3 ngày trước',
    verified: true,
    comment: 'Em ở trọ phòng 10m² trên tầng 4 tôn nóng như lò than. Tiền ít nên lúc đầu lăn tăn, sau gom tiền xúc em K7 này đúng là cứu tinh mùa thi cử! Công suất 240W chạy cả đêm tốn chưa tới 2 số điện. Máy nhỏ nhẹ 8.5kg xách đi đâu cũng tiện. Đáng đồng tiền bát gạo!',
    tag: 'Siêu tiết kiệm điện · Giá hợp lý',
    helpfulCount: 45
  },
  {
    id: 'rev-4',
    name: 'Bác Vũ Đình Thanh',
    city: 'Sơn Trà, Đà Nẵng',
    avatarLetter: 'T',
    avatarColor: 'bg-purple-600',
    productModel: 'G7Pro',
    rating: 5,
    date: '5 ngày trước',
    verified: true,
    comment: 'Giao hàng từ Hà Nội vào Đà Nẵng mất đúng 2 ngày, đóng thùng xốp hai lớp cẩn thận. Bác lớn tuổi rồi nhưng tự cắm điện và lắp ống thoát gió theo tờ hướng dẫn trong 5 phút là xong. Máy làm mát ngay lập tức, remote chữ to dễ nhìn. 5 sao cho shop.',
    tag: 'Dễ sử dụng cho người lớn tuổi',
    helpfulCount: 21
  },
  {
    id: 'rev-5',
    name: 'Phạm Minh Tuấn',
    city: 'Thủ Dầu Một, Bình Dương',
    avatarLetter: 'T',
    avatarColor: 'bg-sky-600',
    productModel: 'T1Pro',
    rating: 5,
    date: '1 tuần trước',
    verified: true,
    comment: 'Đã test thử đo đồng hồ điện: công suất ăn thật tế khoảng 390-410W đúng như cam kết trong thông số kỹ thuật. Độ mát sâu thật sự bằng lốc máy nén gas R290 chứ không phải quạt đá lừa người. Khuyên anh em ở trọ hoặc nhà kính nên sắm 1 con.',
    tag: 'Đúng thông số kỹ thuật',
    helpfulCount: 34
  },
  {
    id: 'rev-6',
    name: 'Đặng Ngọc Ánh',
    city: 'Hồng Bàng, Hải Phòng',
    avatarLetter: 'A',
    avatarColor: 'bg-rose-600',
    productModel: 'K7',
    rating: 4,
    date: '1 tuần trước',
    verified: true,
    comment: 'Máy mát tốt, bàn học góc làm việc của mình giờ dễ chịu hẳn. Trừ nửa sao nhẹ vì ống thoát hơi kèm theo 1.5m hơi ngắn so với vị trí bàn ra cửa sổ nhà mình nên phải mua thêm ống nối ngoài, nhưng shop hỗ trợ tư vấn rất nhiệt tình.',
    tag: 'Gọn gàng · Phục vụ tận tâm',
    helpfulCount: 16
  },
  {
    id: 'rev-7',
    name: 'Vũ Hải Đăng',
    city: 'Ninh Kiều, Cần Thơ',
    avatarLetter: 'D',
    avatarColor: 'bg-indigo-600',
    productModel: 'G7Pro',
    rating: 5,
    date: '9 ngày trước',
    verified: true,
    comment: 'Mua để mang đi xe cắm trại dã ngoại cuối tuần và dùng phòng ngủ phụ ở nhà. Con G7Pro này chạy máy phát hoặc ắc quy kích điện 500W vô tư. Đi camping giữa trưa nắng mà trong lều mát 20 độ ai cũng trầm trồ.',
    tag: 'Tuyệt vời cho Camping & Gia đình',
    helpfulCount: 27
  }
];

export const LIVE_ORDERS_FEED = [
  { name: 'Anh Hoàng', city: 'Hà Nội', model: 'G7Pro', time: '2 phút trước' },
  { name: 'Chị Mai Linh', city: 'TP. Hồ Chí Minh', model: 'T1Pro', time: '5 phút trước' },
  { name: 'Bạn Đức Trọng', city: 'Bình Dương', model: 'K7', time: '9 phút trước' },
  { name: 'Anh Tuấn Anh', city: 'Đà Nẵng', model: 'G7Pro', time: '14 phút trước' },
  { name: 'Cô Bích Ngọc', city: 'Hải Phòng', model: 'T1Pro', time: '22 phút trước' },
  { name: 'Anh Quang Huy', city: 'Cần Thơ', model: 'K7', time: '31 phút trước' },
  { name: 'Chị Thanh Trúc', city: 'Nghệ An', model: 'G7Pro', time: '40 phút trước' },
];

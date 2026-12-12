export interface Product {
  id: 'g7pro' | 't1pro' | 'k7';
  name: string;
  subtitle: string;
  tagline: string;
  badge?: string;
  colorName: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  btu: number;
  btuText: string;
  powerWatt: number;
  powerText: string;
  noiseDb: number;
  noiseText: string;
  weightKg: number;
  weightText: string;
  coolingCapacityWatts: number;
  refrigerant: string;
  roomSize: string;
  image: string;
  accentColor: string;
  idealFor: string;
  highlights: string[];
  specs: {
    label: string;
    value: string;
  }[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'g7pro',
    name: 'G7Pro',
    subtitle: 'Màu Ghi Đặc Trưng · Hiệu Năng Tối Đa',
    tagline: 'Sức mạnh làm lạnh vượt trội. Đáp ứng không gian lớn.',
    badge: 'Bán Chạy Nhất',
    colorName: 'Ghi Titan Metallic',
    price: 6500000,
    originalPrice: 8900000,
    discountPercent: 27,
    btu: 6000,
    btuText: '6000 BTU',
    powerWatt: 450,
    powerText: '450 W',
    noiseDb: 50,
    noiseText: '≤ 50 dB',
    weightKg: 14,
    weightText: '14 kg',
    coolingCapacityWatts: 1750,
    refrigerant: 'R290 / 100g (Eco-Friendly)',
    roomSize: '15 - 25 m²',
    image: '/assets/aistudio/_nh_15_48a6f1af.png',
    accentColor: 'from-slate-700 to-slate-900',
    idealFor: 'Phòng khách, phòng ngủ lớn, văn phòng làm việc, căn hộ chung cư',
    highlights: [
      'Công suất cực đại 6000 BTU làm lạnh sâu tới 16°C trong 5 phút',
      'Tiết kiệm điện vượt trội với chỉ 450W (~4.000đ tiền điện mỗi đêm)',
      'Màn hình LED cảm ứng thông minh hiển thị nhiệt độ phòng',
      'Động cơ biến tần kép vận hành êm ái ≤ 50 dB',
      'Gas R290 thế hệ mới bảo vệ tầng ozone, an toàn tuyệt đối',
      'Bánh xe xoay 360 độ di chuyển nhẹ nhàng giữa các phòng'
    ],
    specs: [
      { label: 'Model', value: 'G7Pro Flagship 2026' },
      { label: 'Điện áp định mức', value: '220 - 240V ~ 50/60Hz' },
      { label: 'Công suất làm lạnh', value: '6000 BTU (1750W nhiệt lạnh)' },
      { label: 'Công suất tiêu thụ điện', value: '450W (Max 650W)' },
      { label: 'Dòng điện định mức', value: '2.0A (Max 3.0A)' },
      { label: 'Môi chất làm lạnh', value: 'Gas sinh thái R290 / 100g' },
      { label: 'Lưu lượng gió tuần hoàn', value: '150 m³/h' },
      { label: 'Độ ồn hoạt động', value: '≤ 50 dB(A)' },
      { label: 'Kích thước máy', value: '500 x 275 x 305 mm' },
      { label: 'Trọng lượng tịnh', value: '14 kg' },
      { label: 'Bảo vệ chống giật', value: 'Class I / Tiêu chuẩn an toàn quốc tế' }
    ]
  },
  {
    id: 't1pro',
    name: 'T1Pro',
    subtitle: 'Màu Trắng Tinh Tế · Cân Bằng Hoàn Hảo',
    tagline: 'Cân bằng hoàn hảo giữa thẩm mỹ, độ êm ái và hiệu suất mát sâu.',
    badge: 'Êm Ái Nhất',
    colorName: 'Trắng Ngọc Trai (Pearl White)',
    price: 5200000,
    originalPrice: 7200000,
    discountPercent: 28,
    btu: 5000,
    btuText: '5000 BTU',
    powerWatt: 400,
    powerText: '400 W',
    noiseDb: 45,
    noiseText: '≤ 45 dB',
    weightKg: 13,
    weightText: '13 kg',
    coolingCapacityWatts: 1300,
    refrigerant: 'R290 / 70g (Eco-Friendly)',
    roomSize: '10 - 18 m²',
    image: '/assets/aistudio/1794814684103_261999024744424996_g2636386143596901648_13620eccd578a2f2cbd6647f70be6b83_51d1f503.jpg',
    accentColor: 'from-sky-600 to-indigo-700',
    idealFor: 'Phòng ngủ gia đình, phòng trẻ nhỏ, người cao tuổi, studio cá nhân',
    highlights: [
      'Công suất 5000 BTU (1300W nhiệt) làm lạnh tự nhiên thoải mái',
      'Độ ồn cực thấp ≤ 45 dB cho giấc ngủ sâu không bị quấy rầy',
      'Thiết kế tay xách công thái học chắc chắn, dễ nhấc mang theo',
      'Tiêu thụ điện chỉ 400W, mát lạnh cả ngày không lo hóa đơn điện',
      'Tính năng lọc ion âm và hút ẩm không khí bảo vệ sức khỏe hô hấp',
      'Đầy đủ remote điều khiển từ xa và chế độ hẹn giờ thông minh'
    ],
    specs: [
      { label: 'Model', value: 'T1Pro Comfort' },
      { label: 'Điện áp định mức', value: '220V ~ 50Hz' },
      { label: 'Công suất làm lạnh', value: '5000 BTU (1300W nhiệt lạnh)' },
      { label: 'Công suất tiêu thụ điện', value: '400W (Max 500W)' },
      { label: 'Dòng điện định mức', value: '1.8A (Max 2.2A)' },
      { label: 'Môi chất làm lạnh', value: 'Gas sinh thái R290 / 70g' },
      { label: 'Lưu lượng gió tuần hoàn', value: '130 m³/h' },
      { label: 'Độ ồn hoạt động', value: '≤ 45 dB(A)' },
      { label: 'Kích thước máy', value: '500 x 275 x 305 mm' },
      { label: 'Trọng lượng tịnh', value: '13 kg' },
      { label: 'Bảo vệ chống giật', value: 'Class I' }
    ]
  },
  {
    id: 'k7',
    name: 'K7',
    subtitle: 'Nhỏ Gọn Tối Đa · Siêu Tiết Kiệm Điện',
    tagline: 'Lựa chọn lý tưởng cho sinh viên, người độc thân. Siêu tiết kiệm.',
    badge: 'Tiết Kiệm Nhất',
    colorName: 'Trắng Bắc Âu (Nordic White)',
    price: 3900000,
    originalPrice: 5500000,
    discountPercent: 29,
    btu: 3500,
    btuText: '3500 BTU',
    powerWatt: 240,
    powerText: '240 W',
    noiseDb: 48,
    noiseText: '48 dB',
    weightKg: 8.5,
    weightText: '8.5 kg',
    coolingCapacityWatts: 850,
    refrigerant: 'R290 / 55g (Eco-Friendly)',
    roomSize: '6 - 12 m²',
    image: '/assets/aistudio/1794814631364_261999024744424996_g2636386143596901648_3d49ce7f766966d64fea48e4d5666692_c22d4efc.jpg',
    accentColor: 'from-emerald-600 to-teal-700',
    idealFor: 'Phòng trọ sinh viên, góc bàn làm việc cá nhân, ký túc xá, lều cắm trại',
    highlights: [
      'Siêu nhẹ chỉ 8.5 kg, dễ dàng nhấc bằng một tay hoặc bỏ cốp ô tô',
      'Tiêu thụ điện chỉ 240W (~1.5 số điện cho 8 tiếng chạy liên tục ~3.000đ)',
      'Làm mát tức thì tại vị trí ngồi học, bàn làm việc, giường ngủ cá nhân',
      'Không cần lắp đặt, cắm vào ổ điện thông thường là mát ngay',
      'Giá thành vừa túi tiền sinh viên và người mới đi làm',
      'Đầy đủ ống xả khí nóng và ngàm kẹp cửa sổ đi kèm trong hộp'
    ],
    specs: [
      { label: 'Model', value: 'K7 Compact Mini' },
      { label: 'Điện áp định mức', value: '220V ~ 50Hz' },
      { label: 'Công suất làm lạnh', value: '3500 BTU (850W nhiệt lạnh)' },
      { label: 'Công suất tiêu thụ điện', value: '240W (Max 280W)' },
      { label: 'Dòng điện định mức', value: '1.3A' },
      { label: 'Môi chất làm lạnh', value: 'Gas sinh thái R290 / 55g' },
      { label: 'Cấp chống sốc / Chống nước', value: 'IPX1' },
      { label: 'Độ ồn hoạt động', value: '48 dB(A)' },
      { label: 'Kích thước máy', value: '380 x 240 x 260 mm' },
      { label: 'Trọng lượng tịnh', value: '8.5 kg' },
      { label: 'Bảo vệ chống giật', value: 'Tiêu chuẩn an toàn xuất khẩu' }
    ]
  }
];

export function formatVND(amount: number): string {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' })
    .format(amount)
    .replace('₫', 'VNĐ');
}

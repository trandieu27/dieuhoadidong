import React from 'react';
import { Wind, Zap, Wrench, ShieldCheck, Droplets, VolumeX, Sparkles, CheckCircle2 } from 'lucide-react';

export const FeatureHighlights: React.FC = () => {
  const features = [
    {
      icon: <Wind className="w-6 h-6 text-sky-600" />,
      title: 'Làm Lạnh Thật Bằng Gas R290',
      description:
        'Sử dụng máy nén Block khí lạnh độc lập với môi chất sinh thái R290. Giảm nhiệt độ phòng xuống 16°C chỉ sau 5 phút, hoàn toàn khác quạt hơi nước gây ẩm mốc vi mạch và đồ gỗ.',
    },
    {
      icon: <Wrench className="w-6 h-6 text-indigo-600" />,
      title: 'Không Cần Đục Tường Khoan Cắt',
      description:
        'Tuyệt đối phù hợp cho nhà trọ, căn hộ thuê, chung cư cấm treo cục nóng bên ngoài hoặc văn phòng tạm. Kèm sẵn bộ nẹp cửa sổ thông minh lắp trong 3 phút.',
    },
    {
      icon: <Zap className="w-6 h-6 text-amber-500" />,
      title: 'Tiết Kiệm Điện 70% Vượt Trội',
      description:
        'Chỉ tiêu thụ 240W - 450W (chỉ bằng 1/3 điều hòa treo tường). Chạy liên tục cả đêm 8 tiếng chỉ tốn từ 2.500đ đến 4.000đ tiền điện.',
    },
    {
      icon: <VolumeX className="w-6 h-6 text-emerald-600" />,
      title: 'Vận Hành Êm Ái ≤ 45 - 50 dB',
      description:
        'Thiết kế buồng tiêu âm kép cùng cánh quạt ly tâm khí động học, âm thanh êm dịu tương đương tiếng thì thầm trong thư viện, đảm bảo giấc ngủ trọn vẹn cho trẻ nhỏ và người già.',
    },
    {
      icon: <Droplets className="w-6 h-6 text-teal-600" />,
      title: 'Chế Độ Hút Ẩm Mùa Nồm & Khử Mùi',
      description:
        'Đa năng 3-trong-1: Vừa làm mát sâu, vừa hút ẩm phòng nồm ẩm lên đến 20L/ngày, giữ phòng luôn khô ráo, sạch khuẩn và thơm tho.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-rose-600" />,
      title: 'Bảo Hành Chính Hãng 24 Tháng',
      description:
        'Cam kết chất lượng chuẩn Đức. 1 đổi 1 tận nơi trong 30 ngày nếu phát sinh lỗi từ nhà sản xuất. Đội ngũ kỹ thuật hỗ trợ trực tuyến 24/7.',
    },
  ];

  return (
    <section id="features" className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">
            CÔNG NGHỆ ĐỘT PHÁ 2026
          </span>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-1 sm:text-4xl [text-wrap:balance]">
            Tại Sao Hơn 1.500 Khách Hàng Chọn CoolAir?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Giải quyết triệt để nỗi khổ nóng bức mùa hè mà không phải tốn chục triệu lắp đặt cục nóng cồng kềnh.
          </p>
        </div>

        {/* 6 Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-slate-50/70 border border-slate-200/80 hover:bg-white hover:border-slate-300 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-white shadow-xs flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison Callout Box: Quạt hơi nước vs Điều hòa di động CoolAir */}
        <div className="mt-12 bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Phân biệt rõ ràng
              </span>
              <h3 className="text-xl sm:text-2xl font-black mt-1">
                Đừng nhầm lẫn với "Quạt điều hòa hơi nước"!
              </h3>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                Nhiều khách hàng mua phải quạt hơi nước chỉ thổi ra ẩm ướt làm hỏng tivi, máy tính và gây nấm mốc nhưng không hề mát khi trời trên 35°C.
              </p>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center gap-2 text-rose-300">
                  <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                  <span>Quạt hơi nước: Chỉ thổi gió ẩm qua tấm giấy, phòng bí bách, ngột ngạt.</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-300 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>CoolAir: Có máy nén Gas làm lạnh sâu 16°C thực thụ như điều hòa hai khối!</span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15">
              <span className="text-xs font-bold text-sky-300 uppercase tracking-wide block mb-2">
                Trọn gói phụ kiện đi kèm trong thùng máy:
              </span>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>1x Thân máy điều hòa CoolAir chính hãng nguyên seal</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>1x Ống xả thoát khí nóng ruột gà co giãn 1.5 mét</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>1x Bộ nẹp thanh trượt chặn cửa sổ kèm cút nối</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>1x Remote điều khiển từ xa cao cấp kèm pin</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>1x Sách hướng dẫn sử dụng tiếng Việt & Phiếu bảo hành 24 tháng</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

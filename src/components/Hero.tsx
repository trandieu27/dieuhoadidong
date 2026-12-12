import React from 'react';
import { ShieldCheck, Truck, RotateCcw, Zap, Sparkles, ArrowDown, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onOrderClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onOrderClick }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/70 via-white to-slate-50 pt-8 pb-14 lg:pt-14 lg:pb-20 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Announcement Bar */}
        <div className="flex items-center justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/80 border border-sky-200 text-sky-800 text-xs sm:text-sm font-semibold shadow-xs">
            <span className="w-2 h-2 rounded-full bg-sky-600 animate-pulse"></span>
            <span>Khuyến Mại Hè 2026: Giảm Ngay Đến 2.400.000 VNĐ + Tặng Bộ Kẹp Cửa Sổ</span>
          </div>
        </div>

        {/* 2-Column Split: Headline & Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="text-xs sm:text-sm font-bold tracking-wider text-sky-600 uppercase">
                CoolAir · Portable Air Conditioner
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight [text-wrap:balance]">
                Giải Pháp Điều Hoà Di Động Thế Hệ Mới
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-indigo-600 block mt-1">
                  Mát Sâu Tức Thì, Không Cần Lắp Đặt
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl [text-wrap:balance]">
                Không khoan đục tường, không chờ đợi thợ. Chỉ cần cắm điện là mát sâu 16°C nhờ lốc máy nén khí Gas R290 tiêu chuẩn Đức. Tiêu thụ điện siêu tiết kiệm từ <strong className="text-slate-900 font-bold">240W – 450W</strong>, phù hợp mọi không gian từ phòng trọ sinh viên, phòng ngủ, phòng khách đến dã ngoại.
              </p>
            </div>

            {/* Key Advantages Bullet List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-start gap-2.5 text-slate-700 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong className="text-slate-900">Làm lạnh thực tế bằng Gas R290</strong> (không phải quạt hơi nước gây ẩm mốc)</span>
              </div>
              <div className="flex items-start gap-2.5 text-slate-700 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong className="text-slate-900">Tiết kiệm 70% điện năng</strong> so với điều hòa treo tường truyền thống</span>
              </div>
              <div className="flex items-start gap-2.5 text-slate-700 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong className="text-slate-900">Có bánh xe & quai xách</strong> di chuyển mọi vị trí dễ dàng</span>
              </div>
              <div className="flex items-start gap-2.5 text-slate-700 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong className="text-slate-900">Bảo hành 24 tháng</strong>, lỗi 1 đổi 1 tận nhà trong 30 ngày đầu</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOrderClick}
                className="px-6 py-3.5 text-base font-bold text-white bg-gradient-to-r from-sky-600 via-sky-700 to-indigo-700 hover:from-sky-700 hover:to-indigo-800 rounded-xl shadow-lg shadow-sky-600/25 hover:shadow-xl transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center gap-2"
              >
                <Zap className="w-5 h-5 text-amber-300 fill-amber-300" />
                <span>Đặt Mua Giữ Ưu Đãi Giảm Giá</span>
              </button>

              <button
                onClick={onExploreClick}
                className="px-5 py-3.5 text-sm font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl shadow-xs transition-colors cursor-pointer flex items-center gap-2"
              >
                <span>Xem 3 Phiên Bản (G7Pro, T1Pro, K7)</span>
                <ArrowDown className="w-4 h-4 text-slate-500" />
              </button>
            </div>

            {/* Social Trust Metrics Strip */}
            <div className="pt-4 border-t border-slate-200/90 flex flex-wrap items-center gap-6 sm:gap-10 text-xs sm:text-sm text-slate-600">
              <div>
                <span className="block text-xl sm:text-2xl font-black text-slate-900 tabular-nums">
                  1.528+
                </span>
                <span>Khách hàng đã nhận máy</span>
              </div>
              <div className="w-px h-8 bg-slate-200"></div>
              <div>
                <span className="block text-xl sm:text-2xl font-black text-amber-600 tabular-nums flex items-center gap-1">
                  4.9 / 5.0 ★
                </span>
                <span>Đánh giá từ người dùng thực</span>
              </div>
              <div className="w-px h-8 bg-slate-200"></div>
              <div>
                <span className="block text-xl sm:text-2xl font-black text-emerald-600 tabular-nums">
                  100%
                </span>
                <span>Miễn phí giao hàng COD toàn quốc</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/90 bg-white group">
              <div className="relative aspect-4/3 sm:aspect-16/10 lg:aspect-4/3 w-full bg-slate-100 overflow-hidden">
                <img
                  src="/src/assets/images/hero_cooler_air_lifestyle_1794373840829.jpg"
                  alt="Không gian phòng khách sử dụng điều hòa di động CoolAir mát lạnh sang trọng"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Overlay Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"></div>
                
                {/* Floating Highlights on Image */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/60 shadow-md">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                    <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                    <span>Làm mát thực tế nhiệt độ 16°C - 30°C</span>
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs uppercase tracking-wider text-sky-300 font-semibold block mb-1">
                    Trải nghiệm thực tế
                  </span>
                  <h3 className="text-base sm:text-lg font-bold leading-snug">
                    Không gian mát lạnh sảng khoái chỉ sau 3 phút cắm nguồn
                  </h3>
                  <p className="text-xs text-slate-200 mt-1 line-clamp-2">
                    Ống thoát gió nóng kết nối nhanh với cửa sổ, hơi lạnh toả đều khắp phòng giúp cả gia đình tận hưởng giấc ngủ sảng khoái.
                  </p>
                </div>
              </div>

              {/* Trust Badges Under Image */}
              <div className="grid grid-cols-3 divide-x divide-slate-100 bg-white p-3 text-center text-xs">
                <div className="flex flex-col items-center justify-center p-2">
                  <Truck className="w-4 h-4 text-sky-600 mb-1" />
                  <span className="font-bold text-slate-800">Miễn Phí Ship</span>
                  <span className="text-[11px] text-slate-500">Toàn quốc 2-3 ngày</span>
                </div>
                <div className="flex flex-col items-center justify-center p-2">
                  <ShieldCheck className="w-4 h-4 text-sky-600 mb-1" />
                  <span className="font-bold text-slate-800">Bảo Hành 2 Năm</span>
                  <span className="text-[11px] text-slate-500">Chính hãng tại nhà</span>
                </div>
                <div className="flex flex-col items-center justify-center p-2">
                  <RotateCcw className="w-4 h-4 text-sky-600 mb-1" />
                  <span className="font-bold text-slate-800">1 Đổi 1 30 Ngày</span>
                  <span className="text-[11px] text-slate-500">Nếu lỗi nhà sản xuất</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

import React from 'react';
import { Wind, ShieldCheck, PhoneCall, Mail, MapPin, Truck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-10 border-t border-slate-800 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-md">
                <Wind className="w-5 h-5" />
              </div>
              <span className="text-xl font-black tracking-tight text-white">
                CoolAir<span className="text-sky-500">.</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Giải pháp điều hòa di động thông minh thế hệ mới 2026. Làm mát sâu tức thì, tiết kiệm điện năng, không cần lắp đặt phức tạp.
            </p>
            <div className="pt-1 flex items-center gap-2 text-xs text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Đã kiểm định an toàn điện & Gas R290</span>
            </div>
          </div>

          {/* 3 models */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase">
              3 Dòng Sản Phẩm Tiêu Biểu
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  <strong className="text-slate-200">G7Pro (6000 BTU)</strong> · Màu ghi titan, công suất đỉnh cao
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  <strong className="text-slate-200">T1Pro (5000 BTU)</strong> · Màu trắng tinh tế, êm ái cho phòng ngủ
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  <strong className="text-slate-200">K7 (3500 BTU)</strong> · Siêu nhẹ 8.5kg, siêu tiết kiệm chỉ 240W
                </a>
              </li>
            </ul>
          </div>

          {/* Customer policies */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase">
              Chính Sách Khách Hàng
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <Truck className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>Giao hàng COD toàn quốc, kiểm tra trước khi trả</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Bảo hành chính hãng 24 tháng tận nơi</span>
              </li>
              <li>
                <span>Đổi mới trong 30 ngày nếu phát sinh lỗi nhà sản xuất</span>
              </li>
              <li>
                <span>Hỗ trợ kỹ thuật lắp đặt qua video call 24/7</span>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wide uppercase">
              Hỗ Trợ & Mua Hàng
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2 text-white font-bold">
                <PhoneCall className="w-4 h-4 text-sky-400" />
                <span>Hotline: 1900 8899 / 0988.688.688</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-400" />
                <span>Email: lienhe@coolair.vn</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>Hà Nội: 168 Nguyễn Xiển, Thanh Xuân</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>TP.HCM: 242 Cộng Hòa, Phường 12, Tân Bình</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 CoolAir Portable Air Conditioner. Bản quyền thuộc về CoolAir Việt Nam.
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Chính sách bảo mật</span>
            <span>·</span>
            <span>Điều khoản bảo hành</span>
            <span>·</span>
            <span>Giấy phép số 010892842/DKKD</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

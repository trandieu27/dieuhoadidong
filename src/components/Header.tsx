import React from 'react';
import { Wind, ShieldCheck, PhoneCall, ShoppingCart, Star, Award } from 'lucide-react';

interface HeaderProps {
  onOrderClick: () => void;
  onOpenOrderHistory: () => void;
  ordersCount: number;
}

export const Header: React.FC<HeaderProps> = ({ onOrderClick, onOpenOrderHistory, ordersCount }) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 h-18">
          
          {/* Zone 1: Brand Wordmark */}
          <a href="#" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
              <Wind className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-slate-900 block leading-none">
                CoolAir<span className="text-sky-600">.</span>
              </span>
              <span className="text-[11px] font-semibold text-slate-500 tracking-wider uppercase block mt-0.5">
                Portable Air Conditioner
              </span>
            </div>
          </a>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <a href="#products" className="hover:text-sky-600 transition-colors whitespace-nowrap">
              3 Dòng Sản Phẩm
            </a>
            <a href="#comparison" className="hover:text-sky-600 transition-colors whitespace-nowrap">
              So Sánh Thông Số
            </a>
            <a href="#features" className="hover:text-sky-600 transition-colors whitespace-nowrap">
              Ưu Điểm Nổi Bật
            </a>
            <a href="#reviews" className="hover:text-sky-600 transition-colors flex items-center gap-1.5 whitespace-nowrap">
              <span>Đánh Giá Khách Hàng</span>
              <span className="inline-flex items-center gap-0.5 text-xs text-amber-600 font-bold bg-amber-50 px-1.5 py-0.5 rounded-sm">
                <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                4.9★
              </span>
            </a>
            <a href="#faq" className="hover:text-sky-600 transition-colors whitespace-nowrap">
              Hỏi Đáp (FAQ)
            </a>
          </nav>

          {/* Zone 3: Primary Action & Hotline */}
          <div className="flex items-center gap-3 shrink-0">
            {ordersCount > 0 && (
              <button
                onClick={onOpenOrderHistory}
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                title="Xem đơn hàng bạn đã đặt"
              >
                <ShoppingCart className="w-4 h-4 text-sky-600" />
                <span>Đơn hàng ({ordersCount})</span>
              </button>
            )}

            <a
              href="tel:19008899"
              className="hidden lg:flex items-center gap-2 text-xs font-bold text-slate-700 px-3 py-2 rounded-lg bg-sky-50 text-sky-700 border border-sky-100 hover:bg-sky-100 transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-sky-600" />
              <span>1900 8899</span>
            </a>

            <button
              onClick={onOrderClick}
              className="px-4 py-2.5 text-xs md:text-sm font-bold text-white bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 rounded-xl shadow-md shadow-sky-600/20 hover:shadow-lg transition-all active:scale-95 whitespace-nowrap cursor-pointer flex items-center gap-1.5"
            >
              <span>Đặt Mua Giảm 29%</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};

import React, { useState, useEffect } from 'react';
import { LIVE_ORDERS_FEED } from '../data/reviews';
import { ShoppingBag, X } from 'lucide-react';

export const RecentPurchaseToast: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (isDismissed) return;

    const interval = setInterval(() => {
      // Hide briefly then show next
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex(prev => (prev + 1) % LIVE_ORDERS_FEED.length);
        setIsVisible(true);
      }, 600);
    }, 6500);

    return () => clearInterval(interval);
  }, [isDismissed]);

  if (isDismissed) return null;

  const currentItem = LIVE_ORDERS_FEED[currentIndex];

  return (
    <div
      className={`fixed bottom-5 left-5 z-40 transition-all duration-500 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 pointer-events-none'
      }`}
    >
      <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3 sm:p-3.5 shadow-xl border border-slate-200/90 flex items-center gap-3 max-w-sm sm:max-w-md">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shrink-0 shadow-sm">
          <ShoppingBag className="w-5 h-5" />
        </div>

        <div className="flex-1 min-w-0 text-xs">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-bold text-slate-900">{currentItem.name}</span>
            <span className="text-slate-500">({currentItem.city})</span>
          </div>
          <p className="text-slate-700 truncate mt-0.5">
            Vừa đặt mua <strong className="text-sky-700 font-bold">{currentItem.model}</strong>
          </p>
          <span className="text-[10px] text-slate-400 font-medium block">
            {currentItem.time} · Đã thanh toán thành công
          </span>
        </div>

        <button
          onClick={() => setIsDismissed(true)}
          className="text-slate-400 hover:text-slate-600 p-1 rounded-md transition-colors cursor-pointer"
          title="Tắt thông báo này"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

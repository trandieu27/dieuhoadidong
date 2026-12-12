import React, { useState, useEffect } from 'react';
import { Timer, Gift, Flame, Sparkles } from 'lucide-react';

export const FlashSaleBanner: React.FC = () => {
  // Countdown timer initialized to 4 hours 42 minutes 18 seconds
  const [timeLeft, setTimeLeft] = useState({
    hours: 4,
    minutes: 42,
    seconds: 18,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 4, minutes: 30, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="bg-gradient-to-r from-rose-600 via-rose-500 to-amber-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          
          {/* Left Text */}
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-white/20 rounded-lg shrink-0">
              <Flame className="w-5 h-5 text-amber-200 fill-amber-200 animate-bounce" />
            </div>
            <div>
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <span className="font-extrabold uppercase tracking-wide text-xs sm:text-sm text-amber-200">
                  Flash Sale Hè 2026
                </span>
                <span className="text-[11px] bg-amber-400 text-slate-900 font-bold px-2 py-0.5 rounded-full">
                  Tiết kiệm đến 29%
                </span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-white/95 mt-0.5">
                Tặng trọn bộ Phụ Kiện Kẹp Cửa Sổ + Ống Thoát Gió 1.5m + Remote thông minh trị giá <span className="font-bold underline decoration-amber-300">650.000 VNĐ</span>
              </p>
            </div>
          </div>

          {/* Right Countdown Clock */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-semibold uppercase tracking-wider text-white/90 hidden sm:inline-block">
              Ưu đãi kết thúc sau:
            </span>
            <div className="flex items-center gap-1 font-mono text-sm sm:text-base font-bold tabular-nums">
              <div className="bg-slate-900/80 px-2.5 py-1 rounded-md text-amber-300 min-w-8 text-center shadow-xs">
                {formatNumber(timeLeft.hours)}
              </div>
              <span className="text-white font-bold">:</span>
              <div className="bg-slate-900/80 px-2.5 py-1 rounded-md text-amber-300 min-w-8 text-center shadow-xs">
                {formatNumber(timeLeft.minutes)}
              </div>
              <span className="text-white font-bold">:</span>
              <div className="bg-slate-900/80 px-2.5 py-1 rounded-md text-amber-300 min-w-8 text-center shadow-xs">
                {formatNumber(timeLeft.seconds)}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

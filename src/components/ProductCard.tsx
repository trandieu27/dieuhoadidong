import React from 'react';
import { Product, formatVND } from '../data/products';
import { Zap, Volume2, Weight, Wind, Eye, Check, ArrowRight, Sparkles } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  isSelected?: boolean;
  onSelect: (product: Product) => void;
  onViewSpecs: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isSelected,
  onSelect,
  onViewSpecs,
}) => {
  const savings = product.originalPrice - product.price;

  return (
    <div
      className={`relative flex flex-col bg-white rounded-3xl border transition-all duration-300 overflow-hidden ${
        isSelected
          ? 'border-sky-500 ring-4 ring-sky-500/20 shadow-xl'
          : 'border-slate-200 hover:border-slate-300 hover:shadow-xl'
      }`}
    >
      {/* Top Banner Tag */}
      {product.badge && (
        <div className="absolute top-4 left-4 z-10">
          <span
            className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-black uppercase tracking-wider rounded-lg shadow-sm text-white ${
              product.id === 'g7pro'
                ? 'bg-slate-900'
                : product.id === 't1pro'
                ? 'bg-sky-600'
                : 'bg-emerald-600'
            }`}
          >
            <Sparkles className="w-3 h-3 text-amber-300" />
            {product.badge}
          </span>
        </div>
      )}

      {/* Discount Badge */}
      <div className="absolute top-4 right-4 z-10">
        <span className="inline-block px-2.5 py-1 text-xs font-black bg-rose-600 text-white rounded-lg shadow-sm">
          -{product.discountPercent}%
        </span>
      </div>

      {/* Product Image Stage */}
      <div className="relative aspect-4/3 w-full bg-slate-50 overflow-hidden flex items-center justify-center p-4">
        <img
          src={product.image}
          alt={`Điều hòa di động CoolAir ${product.name}`}
          className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[11px] text-slate-500 bg-white/80 backdrop-blur-xs px-2.5 py-1 rounded-md">
          <span className="font-semibold text-slate-700">{product.colorName}</span>
          <span>Phù hợp: {product.roomSize}</span>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div>
          {/* Title & Subtitle */}
          <div className="mb-3">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                {product.name}
              </h3>
              <span className="text-xs font-bold text-sky-600 uppercase tracking-wide">
                Thế hệ 2026
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">
              {product.subtitle}
            </p>
            <p className="text-sm text-slate-600 mt-2 line-clamp-2">
              {product.tagline}
            </p>
          </div>

          {/* Pricing Area */}
          <div className="bg-slate-50/90 rounded-2xl p-4 border border-slate-100">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-rose-600 tabular-nums">
                {formatVND(product.price)}
              </span>
              <span className="text-xs sm:text-sm text-slate-400 line-through tabular-nums">
                {formatVND(product.originalPrice)}
              </span>
            </div>
            <div className="text-xs text-emerald-700 font-bold mt-1 flex items-center gap-1">
              <span>✓ Tiết kiệm ngay:</span>
              <span className="tabular-nums font-black">{formatVND(savings)}</span>
            </div>
          </div>

          {/* 4 Core Quick Specs (Matching PDF summary slide 10) */}
          <div className="grid grid-cols-2 gap-2.5 pt-4 text-xs">
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <Wind className="w-4 h-4 text-sky-600 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Công Suất</span>
                <span className="font-bold text-slate-800 tabular-nums">{product.btuText}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <Zap className="w-4 h-4 text-amber-500 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Tiêu Thụ Điện</span>
                <span className="font-bold text-slate-800 tabular-nums">{product.powerText}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <Volume2 className="w-4 h-4 text-indigo-500 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Độ Ồn</span>
                <span className="font-bold text-slate-800 tabular-nums">{product.noiseText}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <Weight className="w-4 h-4 text-slate-600 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Trọng Lượng</span>
                <span className="font-bold text-slate-800 tabular-nums">{product.weightText}</span>
              </div>
            </div>
          </div>

          {/* Key Bullet Points */}
          <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
            {product.highlights.slice(0, 3).map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="line-clamp-1">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Buttons Action */}
        <div className="space-y-2 pt-2">
          <button
            onClick={() => onSelect(product)}
            className={`w-full py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm ${
              isSelected
                ? 'bg-sky-600 text-white hover:bg-sky-700 shadow-sky-600/20'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            <span>{isSelected ? '✓ Đã Chọn Model Này' : `Chọn Mua ${product.name}`}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => onViewSpecs(product)}
            className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-slate-500" />
            <span>Xem tem thông số kỹ thuật chi tiết</span>
          </button>
        </div>

      </div>
    </div>
  );
};

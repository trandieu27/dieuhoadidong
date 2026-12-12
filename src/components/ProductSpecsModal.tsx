import React from 'react';
import { Product, formatVND } from '../data/products';
import { X, Check, ShieldCheck, Zap, Wind, ArrowRight } from 'lucide-react';

interface ProductSpecsModalProps {
  product: Product | null;
  onClose: () => void;
  onSelectToBuy: (product: Product) => void;
}

export const ProductSpecsModal: React.FC<ProductSpecsModalProps> = ({
  product,
  onClose,
  onSelectToBuy,
}) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div>
            <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">
              TEM CHỨNG NHẬN KỸ THUẬT & KIỂM ĐỊNH CHẤT LƯỢNG
            </span>
            <h3 className="text-xl font-black text-slate-900 mt-0.5">
              Điều Hòa Di Động CoolAir {product.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm">
          
          {/* Top Preview */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div className="sm:col-span-5 aspect-4/3 bg-white rounded-xl p-2 flex items-center justify-center border border-slate-200/80">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="sm:col-span-7 space-y-2">
              <div className="inline-block px-2.5 py-1 text-xs font-bold bg-sky-100 text-sky-800 rounded-md">
                {product.colorName}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {product.tagline}
              </p>
              <div className="flex items-baseline gap-2 pt-1">
                <span className="text-2xl font-black text-rose-600 tabular-nums">
                  {formatVND(product.price)}
                </span>
                <span className="text-xs text-slate-400 line-through tabular-nums">
                  {formatVND(product.originalPrice)}
                </span>
                <span className="text-xs font-bold text-emerald-600">
                  (-{product.discountPercent}%)
                </span>
              </div>
            </div>
          </div>

          {/* Technical Specifications Table (Direct from product certification plate) */}
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-3 uppercase tracking-wide flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>Bảng Thông Số Kỹ Thuật Chi Tiết (Certification Specification)</span>
            </h4>
            <div className="border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-100">
              {product.specs.map((spec, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between px-4 py-2.5 text-xs sm:text-sm ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'
                  }`}
                >
                  <span className="font-semibold text-slate-600">{spec.label}</span>
                  <span className="font-bold text-slate-900 text-right">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Feature Highlights List */}
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-2.5 uppercase tracking-wide flex items-center gap-1.5">
              <Wind className="w-4 h-4 text-sky-600" />
              <span>Điểm Nổi Bật Chính</span>
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
              {product.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Warranty & Origin */}
          <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100 flex items-start gap-3 text-xs text-sky-950">
            <ShieldCheck className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block">Chứng chỉ chất lượng & Tiêu chuẩn an toàn điện:</span>
              <p className="mt-0.5 leading-relaxed text-slate-600">
                Sản phẩm đạt chuẩn an toàn Class I, tiêu chuẩn kiểm định độ ồn và nén khí lạnh sinh thái R290 không gây hiệu ứng nhà kính. Bảo hành chính hãng 24 tháng đổi mới tận nhà.
              </p>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            Đóng bảng thông số
          </button>
          
          <button
            onClick={() => {
              onSelectToBuy(product);
              onClose();
            }}
            className="px-6 py-2.5 text-xs sm:text-sm font-bold text-white bg-sky-600 hover:bg-sky-700 rounded-xl shadow-md transition-colors flex items-center gap-2 cursor-pointer"
          >
            <span>Điền Thông Tin Mua {product.name}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

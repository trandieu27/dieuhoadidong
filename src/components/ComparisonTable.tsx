import React from 'react';
import { PRODUCTS, Product, formatVND } from '../data/products';
import { Check, Star, ArrowRight } from 'lucide-react';

interface ComparisonTableProps {
  selectedProductId: string;
  onSelectProduct: (product: Product) => void;
}

export const ComparisonTable: React.FC<ComparisonTableProps> = ({
  selectedProductId,
  onSelectProduct,
}) => {
  return (
    <section id="comparison" className="py-16 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">
            DANH MỤC 2026 · SO SÁNH CHUẨN XÁC
          </span>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-1 sm:text-4xl">
            Bảng Tổng Hợp Thông Số 3 Dòng Máy
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Minh bạch từng thông số kỹ thuật, công suất và chi phí điện năng để bạn dễ dàng chọn mẫu phù hợp nhất với diện tích căn phòng.
          </p>
        </div>

        {/* Responsive Table Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100/70">
                  <th className="py-5 px-6 text-sm font-bold text-slate-700 w-1/4 min-w-[180px]">
                    Đặc Tính Kỹ Thuật
                  </th>
                  {PRODUCTS.map(prod => (
                    <th
                      key={prod.id}
                      className={`py-5 px-6 text-center w-1/4 min-w-[200px] ${
                        selectedProductId === prod.id ? 'bg-sky-50/80' : ''
                      }`}
                    >
                      <div className="flex flex-col items-center">
                        <span className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-0.5">
                          {prod.badge || 'CoolAir'}
                        </span>
                        <span className="text-xl font-black text-slate-900">{prod.name}</span>
                        <span className="text-xs text-slate-500 font-medium">{prod.colorName}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                
                {/* 1. Công Suất Làm Lạnh */}
                <tr className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-4 px-6 font-semibold text-slate-900 bg-slate-50/40">
                    Công Suất Làm Lạnh
                  </td>
                  <td className="py-4 px-6 text-center font-black text-slate-900 text-base">
                    6000 BTU
                    <span className="block text-xs font-normal text-slate-500">1750W nhiệt lạnh</span>
                  </td>
                  <td className="py-4 px-6 text-center font-black text-slate-900 text-base">
                    5000 BTU
                    <span className="block text-xs font-normal text-slate-500">1300W nhiệt lạnh</span>
                  </td>
                  <td className="py-4 px-6 text-center font-black text-slate-900 text-base">
                    3500 BTU
                    <span className="block text-xs font-normal text-slate-500">850W nhiệt lạnh</span>
                  </td>
                </tr>

                {/* 2. Tiêu Thụ Điện */}
                <tr className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-4 px-6 font-semibold text-slate-900 bg-slate-50/40">
                    Tiêu Thụ Điện
                  </td>
                  <td className="py-4 px-6 text-center font-bold text-amber-600">
                    450 W
                    <span className="block text-[11px] font-normal text-slate-500">~4.000đ / 8 tiếng</span>
                  </td>
                  <td className="py-4 px-6 text-center font-bold text-amber-600">
                    400 W
                    <span className="block text-[11px] font-normal text-slate-500">~3.500đ / 8 tiếng</span>
                  </td>
                  <td className="py-4 px-6 text-center font-bold text-amber-600">
                    240 W
                    <span className="block text-[11px] font-normal text-slate-500">~2.500đ / 8 tiếng</span>
                  </td>
                </tr>

                {/* 3. Độ Ồn Tối Đa */}
                <tr className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-4 px-6 font-semibold text-slate-900 bg-slate-50/40">
                    Độ Ồn Tối Đa
                  </td>
                  <td className="py-4 px-6 text-center font-semibold text-slate-700">
                    ≤ 50 dB
                  </td>
                  <td className="py-4 px-6 text-center font-semibold text-slate-700">
                    ≤ 45 dB (Êm ái nhất)
                  </td>
                  <td className="py-4 px-6 text-center font-semibold text-slate-700">
                    48 dB
                  </td>
                </tr>

                {/* 4. Trọng Lượng Máy */}
                <tr className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-4 px-6 font-semibold text-slate-900 bg-slate-50/40">
                    Trọng Lượng Máy
                  </td>
                  <td className="py-4 px-6 text-center font-semibold text-slate-700">
                    14 kg (Có bánh xe 360°)
                  </td>
                  <td className="py-4 px-6 text-center font-semibold text-slate-700">
                    13 kg (Có quai xách)
                  </td>
                  <td className="py-4 px-6 text-center font-semibold text-slate-700">
                    8.5 kg (Siêu nhẹ)
                  </td>
                </tr>

                {/* 5. Diện Tích Đề Xuất */}
                <tr className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-4 px-6 font-semibold text-slate-900 bg-slate-50/40">
                    Diện Tích Phòng
                  </td>
                  <td className="py-4 px-6 text-center text-slate-700 font-medium">
                    15 - 25 m²
                  </td>
                  <td className="py-4 px-6 text-center text-slate-700 font-medium">
                    10 - 18 m²
                  </td>
                  <td className="py-4 px-6 text-center text-slate-700 font-medium">
                    6 - 12 m²
                  </td>
                </tr>

                {/* 6. Môi chất làm lạnh */}
                <tr className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-4 px-6 font-semibold text-slate-900 bg-slate-50/40">
                    Môi Chất Lạnh Gas
                  </td>
                  <td className="py-4 px-6 text-center text-slate-700">
                    R290 / 100g (Sinh thái)
                  </td>
                  <td className="py-4 px-6 text-center text-slate-700">
                    R290 / 70g (Sinh thái)
                  </td>
                  <td className="py-4 px-6 text-center text-slate-700">
                    R290 / 55g (Sinh thái)
                  </td>
                </tr>

                {/* 7. Trọn Bộ Quà Tặng 650k */}
                <tr className="hover:bg-slate-50/60 transition-colors bg-amber-50/30">
                  <td className="py-4 px-6 font-semibold text-slate-900 bg-amber-100/40">
                    Phụ Kiện Kèm Theo
                  </td>
                  <td className="py-4 px-6 text-center text-xs text-slate-700">
                    Ống thoát gió 1.5m + Thanh kẹp cửa sổ + Remote thông minh
                  </td>
                  <td className="py-4 px-6 text-center text-xs text-slate-700">
                    Ống thoát gió 1.5m + Thanh kẹp cửa sổ + Remote thông minh
                  </td>
                  <td className="py-4 px-6 text-center text-xs text-slate-700">
                    Ống thoát gió 1.5m + Thanh kẹp cửa sổ + Remote thông minh
                  </td>
                </tr>

                {/* 8. Giá Bán Ưu Đãi */}
                <tr className="bg-slate-50/90 font-bold">
                  <td className="py-5 px-6 font-black text-slate-900 text-base">
                    Giá Bán Ưu Đãi
                  </td>
                  {PRODUCTS.map(prod => (
                    <td key={prod.id} className="py-5 px-6 text-center">
                      <div className="text-xl sm:text-2xl font-black text-rose-600 tabular-nums">
                        {formatVND(prod.price)}
                      </div>
                      <div className="text-xs text-slate-400 line-through tabular-nums mt-0.5">
                        {formatVND(prod.originalPrice)}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* 9. Chọn Mua Action Row */}
                <tr>
                  <td className="py-4 px-6 bg-slate-50/40">
                    <span className="text-xs font-semibold text-slate-500">Thao tác nhanh</span>
                  </td>
                  {PRODUCTS.map(prod => (
                    <td key={prod.id} className="py-4 px-6 text-center">
                      <button
                        onClick={() => onSelectProduct(prod)}
                        className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                          selectedProductId === prod.id
                            ? 'bg-sky-600 text-white shadow-md'
                            : 'bg-slate-900 text-white hover:bg-slate-800'
                        }`}
                      >
                        <span>{selectedProductId === prod.id ? 'Đang chọn' : `Chọn ${prod.name}`}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  ))}
                </tr>

              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
};

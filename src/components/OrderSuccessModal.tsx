import React from 'react';
import { OrderData } from './OrderAndReviewsSection';
import { formatVND } from '../data/products';
import { CheckCircle2, Phone, Truck, ShieldCheck, X, QrCode, Copy } from 'lucide-react';

interface OrderSuccessModalProps {
  order: OrderData | null;
  onClose: () => void;
  onViewHistory: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  order,
  onClose,
  onViewHistory,
}) => {
  if (!order) return null;

  const copyToClipboard = (text: string) => {
    navigator.clipboard?.writeText(text);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors z-10 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Success State */}
        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-6 text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 shadow-inner">
            <CheckCircle2 className="w-10 h-10 text-white" />
          </div>
          <span className="text-xs font-bold tracking-wider uppercase text-emerald-200 block">
            ĐẶT HÀNG THÀNH CÔNG
          </span>
          <h2 className="text-2xl font-black mt-1">Cảm Ơn Quý Khách!</h2>
          <p className="text-xs sm:text-sm text-emerald-100 mt-1 max-w-xs mx-auto">
            Mã đơn hàng: <strong className="text-white font-mono text-base">{order.orderId}</strong>
          </p>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm">
          
          {/* Dispatch Notice */}
          <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-100 flex items-start gap-3">
            <Phone className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
            <div className="text-xs text-sky-900 leading-relaxed">
              <strong>Chuyên viên tư vấn kỹ thuật</strong> sẽ liên hệ qua số <strong>{order.phoneNumber}</strong> trong vòng <strong>15 phút</strong> để xác nhận thời gian giao hàng và phụ kiện ngàm cửa sổ phù hợp với nhà bạn.
            </div>
          </div>

          {/* Order Details */}
          <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-xs sm:text-sm">
            <div className="font-bold text-slate-900 pb-2 border-b border-slate-200 flex items-center justify-between">
              <span>Chi tiết đơn hàng #{order.orderId}</span>
              <span className="text-xs text-slate-500 font-normal">{order.createdAt}</span>
            </div>

            <div className="flex items-center gap-3">
              <img
                src={order.product.image}
                alt={order.product.name}
                className="w-14 h-14 object-contain rounded-xl bg-white p-1 border border-slate-200 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-slate-900 text-sm">{order.product.name}</h4>
                <p className="text-xs text-slate-500">{order.product.colorName} · {order.product.btuText}</p>
                <div className="text-xs font-semibold text-slate-700 mt-0.5">
                  Số lượng: <strong className="text-slate-900">{order.quantity} chiếc</strong>
                </div>
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-200 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Người nhận:</span>
                <span className="font-semibold text-slate-900">{order.customerName}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Số điện thoại:</span>
                <span className="font-semibold text-slate-900">{order.phoneNumber}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Địa chỉ nhận hàng:</span>
                <span className="font-semibold text-slate-900 text-right max-w-[65%] truncate">
                  {order.address}, {order.city}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Phương thức thanh toán:</span>
                <span className="font-bold text-sky-700">
                  {order.paymentMethod === 'COD' ? 'Thanh toán COD khi nhận hàng' : 'Chuyển khoản VietQR'}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Vận chuyển & Quà tặng:</span>
                <span className="text-emerald-700 font-bold">Miễn phí toàn quốc (0đ)</span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline font-bold text-sm">
                <span className="text-slate-900">Tổng thanh toán:</span>
                <span className="text-lg font-black text-rose-600 tabular-nums">
                  {formatVND(order.totalAmount)}
                </span>
              </div>
            </div>
          </div>

          {/* If VietQR selected, show bank transfer QR */}
          {order.paymentMethod === 'BANK' && (
            <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 text-xs space-y-2.5">
              <div className="flex items-center gap-2 font-bold text-indigo-900">
                <QrCode className="w-4 h-4 text-indigo-600" />
                <span>Thông Tin Chuyển Khoản Ngân Hàng (VietQR)</span>
              </div>
              <p className="text-slate-600 leading-normal text-[11px]">
                Quý khách có thể chuyển khoản trước hoặc chờ nhân viên gọi điện hỗ trợ:
              </p>
              <div className="bg-white p-3 rounded-xl border border-indigo-100 font-mono text-slate-800 space-y-1">
                <div>Ngân hàng: <strong>MB BANK (Quân Đội)</strong></div>
                <div>Số tài khoản: <strong>0988688688</strong></div>
                <div>Chủ tài khoản: <strong>COOLAIR VIETNAM</strong></div>
                <div className="text-rose-600 font-bold">
                  Nội dung CK: <strong>{order.orderId} {order.phoneNumber}</strong>
                </div>
              </div>
            </div>
          )}

          {/* Delivery & Warranty Guarantees */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <Truck className="w-4 h-4 text-sky-600 shrink-0" />
              <span className="text-slate-700 font-medium">Giao hỏa tốc 2-3 ngày</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="text-slate-700 font-medium">Được cắm thử máy</span>
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          <button
            onClick={onViewHistory}
            className="px-4 py-2.5 text-xs font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-200/70 rounded-xl transition-colors cursor-pointer"
          >
            Xem lịch sử đơn đã đặt
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2.5 text-xs sm:text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-sm transition-colors cursor-pointer"
          >
            Đã Hiểu & Đóng
          </button>
        </div>

      </div>
    </div>
  );
};

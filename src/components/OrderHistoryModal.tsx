import React from 'react';
import { OrderData } from './OrderAndReviewsSection';
import { formatVND } from '../data/products';
import { X, ShoppingBag, Truck, Calendar, Phone, MapPin, CheckCircle2 } from 'lucide-react';

interface OrderHistoryModalProps {
  orders: OrderData[];
  onClose: () => void;
  onClearOrders?: () => void;
}

export const OrderHistoryModal: React.FC<OrderHistoryModalProps> = ({
  orders,
  onClose,
  onClearOrders,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-sky-100 rounded-xl text-sky-700">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900">
                Đơn Hàng Của Bạn ({orders.length})
              </h3>
              <p className="text-xs text-slate-500">
                Lịch sử các đơn đặt mua điều hòa CoolAir đã lưu
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Orders list */}
        <div className="p-6 overflow-y-auto space-y-4">
          {orders.length === 0 ? (
            <div className="text-center py-12 text-slate-500 space-y-2">
              <ShoppingBag className="w-12 h-12 mx-auto text-slate-300 stroke-1" />
              <p className="font-semibold text-sm">Chưa có đơn hàng nào được ghi nhận.</p>
              <p className="text-xs text-slate-400">Hãy chọn dòng máy và điền thông tin để đặt hàng nhé!</p>
            </div>
          ) : (
            orders.map(order => (
              <div
                key={order.orderId}
                className="p-4 rounded-2xl border border-slate-200/90 bg-white hover:border-slate-300 transition-colors shadow-2xs space-y-3"
              >
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-slate-900 text-sm font-mono">
                      #{order.orderId}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                      <Truck className="w-3 h-3" />
                      Đang xử lý xuất kho
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {order.createdAt}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <img
                    src={order.product.image}
                    alt={order.product.name}
                    className="w-12 h-12 object-contain bg-slate-50 rounded-lg p-1 border border-slate-100"
                  />
                  <div className="flex-1">
                    <div className="font-bold text-sm text-slate-900">
                      {order.product.name} ({order.product.colorName})
                    </div>
                    <div className="text-xs text-slate-500">
                      Số lượng: <strong>{order.quantity} máy</strong> · {order.product.btuText}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-400 block">Tổng tiền:</span>
                    <span className="font-black text-rose-600 text-sm tabular-nums">
                      {formatVND(order.totalAmount)}
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5 truncate">
                    <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{order.customerName} - {order.phoneNumber}</span>
                  </div>
                  <div className="flex items-center gap-1.5 truncate">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{order.address}, {order.city}</span>
                  </div>
                </div>

                <div className="text-[11px] text-emerald-700 font-medium bg-emerald-50/70 p-2 rounded-xl flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Hình thức: {order.paymentMethod === 'COD' ? 'Thanh toán khi nhận hàng (COD)' : 'Chuyển khoản VietQR'} - Miễn phí vận chuyển</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          {orders.length > 0 && onClearOrders ? (
            <button
              onClick={onClearOrders}
              className="text-xs text-rose-600 hover:text-rose-700 font-semibold cursor-pointer"
            >
              Xóa lịch sử đơn trên máy này
            </button>
          ) : (
            <div></div>
          )}
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs sm:text-sm font-bold text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
          >
            Đóng
          </button>
        </div>

      </div>
    </div>
  );
};

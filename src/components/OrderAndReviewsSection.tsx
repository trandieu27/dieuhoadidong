import React, { useState } from 'react';
import { Product, PRODUCTS, formatVND } from '../data/products';
import { Review, REVIEW_STATS, INITIAL_REVIEWS } from '../data/reviews';
import { 
  Star, ShieldCheck, Truck, ThumbsUp, CheckCircle2, 
  Send, User, Phone, MapPin, FileText, Gift, Sparkles, 
  CreditCard, Banknote, RefreshCw, AlertCircle
} from 'lucide-react';

export interface OrderData {
  orderId: string;
  customerName: string;
  phoneNumber: string;
  city: string;
  address: string;
  note: string;
  paymentMethod: 'COD' | 'BANK';
  product: Product;
  quantity: number;
  totalAmount: number;
  createdAt: string;
}

interface OrderAndReviewsSectionProps {
  selectedProduct: Product;
  onSelectProduct: (product: Product) => void;
  onOrderSuccess: (order: OrderData) => void;
}

const VIETNAM_CITIES = [
  'Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Cần Thơ',
  'Bình Dương', 'Đồng Nai', 'Bắc Ninh', 'Quảng Ninh', 'Nghệ An',
  'Thanh Hóa', 'Huế', 'Khánh Hòa', 'Lâm Đồng', 'Đắk Lắk',
  'Thái Nguyên', 'Nam Định', 'Thái Bình', 'Hải Dương', 'Vĩnh Phúc',
  'Tỉnh khác (Điền chi tiết vào địa chỉ)'
];

export const OrderAndReviewsSection: React.FC<OrderAndReviewsSectionProps> = ({
  selectedProduct,
  onSelectProduct,
  onOrderSuccess,
}) => {
  // Form states
  const [quantity, setQuantity] = useState<number>(1);
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [city, setCity] = useState(VIETNAM_CITIES[0]);
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'BANK'>('COD');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Reviews states
  const [reviewsList, setReviewsList] = useState<Review[]>(INITIAL_REVIEWS);
  const [activeModelFilter, setActiveModelFilter] = useState<'ALL' | 'G7Pro' | 'T1Pro' | 'K7'>('ALL');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReviewerName, setNewReviewerName] = useState('');
  const [newReviewerCity, setNewReviewerCity] = useState('Hà Nội');
  const [newReviewModel, setNewReviewModel] = useState<'G7Pro' | 'T1Pro' | 'K7'>('G7Pro');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');

  // Total calculation
  const totalAmount = selectedProduct.price * quantity;
  const originalTotal = selectedProduct.originalPrice * quantity;
  const totalSavings = originalTotal - totalAmount;

  // Handle Form Submission
  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Validate name
    if (!customerName.trim() || customerName.trim().length < 2) {
      setFormError('Vui lòng nhập họ và tên của bạn.');
      return;
    }

    // Validate Vietnamese Phone Number (10 digits starting with 03, 05, 07, 08, 09)
    const phoneRegex = /^(0)(3|5|7|8|9)[0-9]{8}$/;
    const cleanPhone = phoneNumber.replace(/[\s.-]/g, '');
    if (!phoneRegex.test(cleanPhone)) {
      setFormError('Vui lòng nhập đúng số điện thoại di động Việt Nam (10 chữ số, bắt đầu bằng 03, 05, 07, 08, 09).');
      return;
    }

    // Validate address
    if (!address.trim() || address.trim().length < 5) {
      setFormError('Vui lòng nhập địa chỉ nhận hàng chi tiết (số nhà, tên đường, phường/xã).');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newOrder: OrderData = {
        orderId: `CA-${Math.floor(10000 + Math.random() * 90000)}`,
        customerName: customerName.trim(),
        phoneNumber: cleanPhone,
        city,
        address: address.trim(),
        note: note.trim(),
        paymentMethod,
        product: selectedProduct,
        quantity,
        totalAmount,
        createdAt: new Date().toLocaleString('vi-VN'),
      };

      // Reset form & notify parent
      setIsSubmitting(false);
      onOrderSuccess(newOrder);
    }, 600);
  };

  // Handle New Review submission
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewerName.trim() || !newReviewComment.trim()) return;

    const addedReview: Review = {
      id: `rev-${Date.now()}`,
      name: newReviewerName.trim(),
      city: newReviewerCity,
      avatarLetter: newReviewerName.trim()[0].toUpperCase(),
      avatarColor: 'bg-sky-600',
      productModel: newReviewModel,
      rating: newReviewRating,
      date: 'Vừa xong',
      verified: true,
      comment: newReviewComment.trim(),
      tag: 'Khách hàng vừa trải nghiệm',
      helpfulCount: 1,
    };

    setReviewsList([addedReview, ...reviewsList]);
    setNewReviewerName('');
    setNewReviewComment('');
    setShowReviewForm(false);
  };

  // Like a review
  const handleLikeReview = (id: string) => {
    setReviewsList(prev =>
      prev.map(r => (r.id === id ? { ...r, helpfulCount: r.helpfulCount + 1 } : r))
    );
  };

  // Filtered reviews
  const filteredReviews = reviewsList.filter(r => {
    if (activeModelFilter === 'ALL') return true;
    return r.productModel === activeModelFilter;
  });

  return (
    <section id="order-section" className="py-16 bg-slate-100/80 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">
            ĐẶT HÀNG TRỰC TUYẾN · KIỂM TRA HÀNG MỚI THANH TOÁN
          </span>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-1 sm:text-4xl [text-wrap:balance]">
            Điền Thông Tin Nhận Hàng & Đánh Giá Thực Tế
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Đơn hàng được bảo hiểm vận chuyển 100%. Khách hàng nhận máy, mở thùng kiểm tra đúng nguyên seal mới thanh toán.
          </p>
        </div>

        {/* 2-Column Core Architecture: Left is Order Form, Right is Reviews & Social Proof */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ========================================================= */}
          {/* CỘT TRÁI: FORM ĐIỀN THÔNG TIN MUA HÀNG (7/12 cols on desktop) */}
          {/* ========================================================= */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
            
            <div className="flex items-center justify-between pb-6 border-b border-slate-100">
              <div>
                <h3 className="text-xl font-black text-slate-900">
                  Thông Tin Đặt Mua CoolAir
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Áp dụng giá Flash Sale giảm đến 29% + Quà tặng 650.000đ
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                <Truck className="w-3.5 h-3.5" />
                <span>Free Ship Toàn Quốc</span>
              </div>
            </div>

            <form onSubmit={handleSubmitOrder} className="mt-6 space-y-6">
              
              {/* Bước 1: Chọn Model Sản Phẩm */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2.5">
                  1. Chọn Phiên Bản Điều Hòa Bạn Muốn Mua:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {PRODUCTS.map(prod => {
                    const isCurrent = selectedProduct.id === prod.id;
                    return (
                      <div
                        key={prod.id}
                        onClick={() => onSelectProduct(prod)}
                        className={`relative p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                          isCurrent
                            ? 'border-sky-600 bg-sky-50/50 shadow-sm ring-2 ring-sky-500/20'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="w-12 h-12 object-contain rounded-lg bg-slate-50 p-1 shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <div className="flex items-center gap-1">
                              <span className="font-black text-sm text-slate-900">{prod.name}</span>
                              <span className="text-[10px] bg-rose-100 text-rose-700 font-bold px-1.5 py-0.2 rounded-sm">
                                -{prod.discountPercent}%
                              </span>
                            </div>
                            <span className="text-[11px] text-slate-500 font-medium block">
                              {prod.btuText} · {prod.powerText}
                            </span>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-slate-100 flex items-baseline justify-between">
                          <span className="font-black text-rose-600 text-sm tabular-nums">
                            {formatVND(prod.price)}
                          </span>
                          <span className="text-[11px] text-slate-400 line-through tabular-nums">
                            {formatVND(prod.originalPrice)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bước 2: Số Lượng & Quà Tặng Tự Động */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    2. Số Lượng Máy:
                  </label>
                  <div className="inline-flex items-center border border-slate-300 rounded-xl bg-white shadow-xs">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2.5 text-base font-bold text-slate-700 hover:bg-slate-100 rounded-l-xl transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-5 py-2.5 font-black text-slate-900 text-base tabular-nums border-x border-slate-200">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2.5 text-base font-bold text-slate-700 hover:bg-slate-100 rounded-r-xl transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-3 flex items-start gap-2.5">
                  <Gift className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-amber-900 block">
                      Quà tặng kèm theo (0đ):
                    </span>
                    <span className="text-[11px] text-amber-800 leading-tight block mt-0.5">
                      Bộ ngàm kẹp cửa sổ + Ống thoát khí 1.5m + Remote + Freeship toàn quốc
                    </span>
                  </div>
                </div>
              </div>

              {/* Bước 3: Thông Tin Người Nhận Hàng */}
              <div className="space-y-4 pt-2 border-t border-slate-100">
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  3. Thông Tin Nhận Hàng:
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Họ và tên */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      <span>Họ và Tên *</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={e => setCustomerName(e.target.value)}
                      placeholder="Ví dụ: Nguyễn Văn An"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-sky-500 focus:ring-3 focus:ring-sky-500/15 outline-hidden text-sm text-slate-900 placeholder:text-slate-400 transition-all"
                    />
                  </div>

                  {/* Số điện thoại */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>Số Điện Thoại (Nhận cuộc gọi xác nhận) *</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={e => setPhoneNumber(e.target.value)}
                      placeholder="Ví dụ: 0988 123 456"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-sky-500 focus:ring-3 focus:ring-sky-500/15 outline-hidden text-sm text-slate-900 placeholder:text-slate-400 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Tỉnh / Thành phố */}
                  <div className="sm:col-span-1">
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>Tỉnh / Thành Phố *</span>
                    </label>
                    <select
                      value={city}
                      onChange={e => setCity(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:border-sky-500 focus:ring-3 focus:ring-sky-500/15 outline-hidden text-sm text-slate-900 bg-white transition-all cursor-pointer"
                    >
                      {VIETNAM_CITIES.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  {/* Địa chỉ chi tiết */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 flex items-center gap-1.5">
                      <span>Địa Chỉ Giao Hàng Cụ Thể *</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={e => setAddress(e.target.value)}
                      placeholder="Số nhà, ngõ/ngách, tên đường, thôn, phường/xã..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-sky-500 focus:ring-3 focus:ring-sky-500/15 outline-hidden text-sm text-slate-900 placeholder:text-slate-400 transition-all"
                    />
                  </div>
                </div>

                {/* Ghi chú */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-slate-400" />
                    <span>Ghi Chú Đơn Hàng (Nếu có)</span>
                  </label>
                  <input
                    type="text"
                    value={note}
                    onChange={e => setNote(e.target.value)}
                    placeholder="Ví dụ: Giao vào giờ hành chính, gọi trước 15 phút..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-sky-500 focus:ring-3 focus:ring-sky-500/15 outline-hidden text-sm text-slate-900 placeholder:text-slate-400 transition-all"
                  />
                </div>
              </div>

              {/* Bước 4: Phương thức thanh toán */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  4. Phương Thức Thanh Toán:
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label
                    onClick={() => setPaymentMethod('COD')}
                    className={`flex items-start gap-3 p-3.5 rounded-2xl border-2 cursor-pointer transition-all ${
                      paymentMethod === 'COD'
                        ? 'border-sky-600 bg-sky-50/50'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'COD'}
                      onChange={() => setPaymentMethod('COD')}
                      className="mt-1 text-sky-600 focus:ring-sky-500"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <Banknote className="w-4 h-4 text-emerald-600" />
                        <span className="text-xs sm:text-sm font-bold text-slate-900">
                          Thanh toán COD khi nhận hàng
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-500 block mt-0.5">
                        Kiểm tra máy chuẩn nguyên seal mới gửi tiền cho shipper.
                      </span>
                    </div>
                  </label>

                  <label
                    onClick={() => setPaymentMethod('BANK')}
                    className={`flex items-start gap-3 p-3.5 rounded-2xl border-2 cursor-pointer transition-all ${
                      paymentMethod === 'BANK'
                        ? 'border-sky-600 bg-sky-50/50'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'BANK'}
                      onChange={() => setPaymentMethod('BANK')}
                      className="mt-1 text-sky-600 focus:ring-sky-500"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <CreditCard className="w-4 h-4 text-indigo-600" />
                        <span className="text-xs sm:text-sm font-bold text-slate-900">
                          Chuyển khoản VietQR
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-500 block mt-0.5">
                        Quét mã QR tự động điền mã đơn hàng nhanh chóng.
                      </span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Lỗi Form nếu có */}
              {formError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Tóm tắt hóa đơn thanh toán */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 space-y-2 text-sm">
                <div className="flex justify-between text-slate-600 text-xs sm:text-sm">
                  <span>Sản phẩm: {selectedProduct.name} x {quantity} máy</span>
                  <span className="tabular-nums font-semibold">{formatVND(totalAmount)}</span>
                </div>
                <div className="flex justify-between text-slate-500 text-xs">
                  <span>Giá niêm yết ban đầu:</span>
                  <span className="line-through tabular-nums">{formatVND(originalTotal)}</span>
                </div>
                <div className="flex justify-between text-emerald-600 text-xs font-semibold">
                  <span>Tiết kiệm được:</span>
                  <span className="tabular-nums font-bold">-{formatVND(totalSavings)}</span>
                </div>
                <div className="flex justify-between text-slate-600 text-xs">
                  <span>Phí vận chuyển giao hàng:</span>
                  <span className="text-emerald-700 font-bold uppercase">Miễn phí (0 VNĐ)</span>
                </div>
                <div className="flex justify-between text-slate-600 text-xs">
                  <span>Bộ phụ kiện ngàm cửa sổ & ống 1.5m:</span>
                  <span className="text-emerald-700 font-bold uppercase">Tặng kèm (0 VNĐ)</span>
                </div>
                <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline">
                  <span className="font-black text-slate-900 text-base">TỔNG THANH TOÁN:</span>
                  <span className="text-2xl font-black text-rose-600 tabular-nums">
                    {formatVND(totalAmount)}
                  </span>
                </div>
              </div>

              {/* Nút Đặt Hàng Chính */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 rounded-2xl text-base font-black text-white bg-gradient-to-r from-rose-600 via-rose-500 to-amber-600 hover:from-rose-700 hover:to-amber-700 shadow-xl shadow-rose-600/25 hover:shadow-2xl transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2.5"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>Đang gửi đơn hàng của bạn...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>XÁC NHẬN ĐẶT HÀNG NGAY (GIẢM GIÁ {selectedProduct.discountPercent}%)</span>
                  </>
                )}
              </button>

              {/* Cam kết dưới nút đặt hàng */}
              <div className="flex items-center justify-center gap-4 text-[11px] sm:text-xs text-slate-500 text-center">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Bảo hành chính hãng 24 tháng
                </span>
                <span>•</span>
                <span>Kiểm tra hàng trước khi trả tiền</span>
                <span>•</span>
                <span>Hỗ trợ kỹ thuật 24/7</span>
              </div>

            </form>

          </div>

          {/* ========================================================= */}
          {/* CỘT PHẢI: KHU VỰC ĐÁNH GIÁ CỦA NGƯỜI ĐÃ MUA HÀNG (5/12 cols) */}
          {/* Exact requirement: "ben phải sẽ là đánh giá của người đã mua */}
          {/* hàng và số lượng đã mua ảo khoảng 1500 người và đánh giá 4.9 sao" */}
          {/* ========================================================= */}
          <div id="reviews" className="lg:col-span-5 space-y-6">
            
            {/* 1. Header Card: Social Proof & Overall Rating */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <span className="text-[11px] font-bold text-sky-600 uppercase tracking-wider block">
                    UY TÍN ĐƯỢC KIỂM CHỨNG
                  </span>
                  <h3 className="text-lg font-black text-slate-900 mt-0.5">
                    Đánh Giá Của Khách Hàng
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-500 block">Số lượng đã bán:</span>
                  <span className="text-lg font-black text-emerald-600 tabular-nums">
                    {REVIEW_STATS.totalSold.toLocaleString('vi-VN')}+ máy
                  </span>
                </div>
              </div>

              {/* 4.9 Star Big Rating Score Display */}
              <div className="py-5 flex items-center gap-6">
                <div className="text-center shrink-0">
                  <span className="text-5xl font-black text-slate-900 tracking-tight tabular-nums block leading-none">
                    {REVIEW_STATS.averageRating}
                  </span>
                  <div className="flex items-center justify-center gap-0.5 text-amber-500 mt-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs text-slate-500 mt-1 block">
                    {REVIEW_STATS.totalReviews.toLocaleString('vi-VN')} đánh giá
                  </span>
                </div>

                {/* Star Progress Bars */}
                <div className="flex-1 space-y-1.5 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-10 text-slate-600 font-semibold">5 sao</span>
                    <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-400 rounded-full"
                        style={{ width: `${REVIEW_STATS.fiveStarPercent}%` }}
                      ></div>
                    </div>
                    <span className="w-8 text-right text-slate-500 font-bold tabular-nums">
                      {REVIEW_STATS.fiveStarPercent}%
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="w-10 text-slate-600 font-semibold">4 sao</span>
                    <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-400/80 rounded-full"
                        style={{ width: `${REVIEW_STATS.fourStarPercent}%` }}
                      ></div>
                    </div>
                    <span className="w-8 text-right text-slate-500 font-bold tabular-nums">
                      {REVIEW_STATS.fourStarPercent}%
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="w-10 font-semibold">3 sao</span>
                    <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-slate-300 rounded-full" style={{ width: '0%' }}></div>
                    </div>
                    <span className="w-8 text-right font-bold tabular-nums">0%</span>
                  </div>

                  <div className="pt-2 text-[11px] text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{REVIEW_STATS.recommendPercent}% khách khuyên bạn bè nên mua</span>
                  </div>
                </div>
              </div>

              {/* Model Filter Pills */}
              <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => setActiveModelFilter('ALL')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeModelFilter === 'ALL'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Tất cả ({reviewsList.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModelFilter('G7Pro')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeModelFilter === 'G7Pro'
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  G7Pro (6000 BTU)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModelFilter('T1Pro')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeModelFilter === 'T1Pro'
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  T1Pro (5000 BTU)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModelFilter('K7')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    activeModelFilter === 'K7'
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  K7 (3500 BTU)
                </button>
              </div>

              {/* Action Button: Viết Đánh Giá Của Bạn */}
              <div className="mt-4 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="w-full py-2 px-3 text-xs font-bold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>{showReviewForm ? '✕ Đóng khung gửi đánh giá' : '✍ Viết đánh giá & chia sẻ trải nghiệm'}</span>
                </button>
              </div>

              {/* Interactive Write Review Form */}
              {showReviewForm && (
                <form onSubmit={handleAddReview} className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
                  <div className="font-bold text-slate-800 text-sm">Gửi Nhận Xét Của Bạn:</div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      placeholder="Họ tên của bạn"
                      value={newReviewerName}
                      onChange={e => setNewReviewerName(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
                    />
                    <select
                      value={newReviewModel}
                      onChange={e => setNewReviewModel(e.target.value as any)}
                      className="px-2 py-2 rounded-lg border border-slate-300 bg-white font-semibold"
                    >
                      <option value="G7Pro">Máy G7Pro</option>
                      <option value="T1Pro">Máy T1Pro</option>
                      <option value="K7">Máy K7</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-600">Đánh giá số sao:</span>
                    <div className="flex items-center gap-1 text-amber-500">
                      {[1, 2, 3, 4, 5].map(st => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setNewReviewRating(st)}
                          className="cursor-pointer"
                        >
                          <Star
                            className={`w-4 h-4 ${
                              st <= newReviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <textarea
                    required
                    rows={2}
                    placeholder="Chia sẻ cảm nhận về độ mát, độ êm, tiền điện..."
                    value={newReviewComment}
                    onChange={e => setNewReviewComment(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                  ></textarea>

                  <button
                    type="submit"
                    className="w-full py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-lg transition-colors cursor-pointer"
                  >
                    Đăng Đánh Giá
                  </button>
                </form>
              )}

            </div>

            {/* 2. Customer Reviews List Feed */}
            <div className="space-y-3.5 max-h-[720px] overflow-y-auto pr-1">
              {filteredReviews.map(rev => (
                <div
                  key={rev.id}
                  className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-colors"
                >
                  {/* Top user row */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-9 h-9 rounded-full ${rev.avatarColor} text-white font-black text-sm flex items-center justify-center shrink-0 shadow-xs`}
                      >
                        {rev.avatarLetter}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold text-slate-900 text-xs sm:text-sm">
                            {rev.name}
                          </span>
                          {rev.verified && (
                            <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.2 rounded-sm">
                              <CheckCircle2 className="w-2.5 h-2.5" />
                              Đã mua hàng
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-500 block">
                          {rev.city} · {rev.date}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center text-amber-400 shrink-0">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                  </div>

                  {/* Purchased Model & Feature Tag */}
                  <div className="mt-2.5 flex items-center gap-2 flex-wrap text-[11px]">
                    <span className="font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md">
                      Dòng máy: {rev.productModel}
                    </span>
                    <span className="text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md font-medium">
                      {rev.tag}
                    </span>
                  </div>

                  {/* Comment */}
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    "{rev.comment}"
                  </p>

                  {/* Bottom Helpful Button */}
                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                    <span>Trải nghiệm thực tế</span>
                    <button
                      type="button"
                      onClick={() => handleLikeReview(rev.id)}
                      className="inline-flex items-center gap-1 text-slate-600 hover:text-sky-600 transition-colors cursor-pointer"
                    >
                      <ThumbsUp className="w-3 h-3" />
                      <span>Hữu ích ({rev.helpfulCount})</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Live Trust Banner under reviews */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-sky-950 text-white text-xs space-y-2 shadow-md">
              <div className="flex items-center gap-2 font-bold text-amber-400">
                <Sparkles className="w-4 h-4" />
                <span>Cam kết đồng hành trọn đời</span>
              </div>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                Mỗi sản phẩm gửi đi đều kèm thẻ bảo hành dán tem chống hàng giả, kích hoạt bảo hành điện tử qua số điện thoại của quý khách.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

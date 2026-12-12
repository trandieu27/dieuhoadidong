import React, { useState, useEffect } from 'react';
import { PRODUCTS, Product, formatVND } from './data/products';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FlashSaleBanner } from './components/FlashSaleBanner';
import { ProductCard } from './components/ProductCard';
import { ComparisonTable } from './components/ComparisonTable';
import { FeatureHighlights } from './components/FeatureHighlights';
import { OrderAndReviewsSection, OrderData } from './components/OrderAndReviewsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ProductSpecsModal } from './components/ProductSpecsModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { OrderHistoryModal } from './components/OrderHistoryModal';
import { RecentPurchaseToast } from './components/RecentPurchaseToast';
import { Zap, PhoneCall, ArrowUp } from 'lucide-react';

export default function App() {
  // Selected product for purchasing
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]); // default G7Pro
  // Modal states
  const [specsModalProduct, setSpecsModalProduct] = useState<Product | null>(null);
  const [successOrder, setSuccessOrder] = useState<OrderData | null>(null);
  const [showOrderHistory, setShowOrderHistory] = useState<boolean>(false);
  
  // Orders history stored in local storage
  const [orders, setOrders] = useState<OrderData[]>(() => {
    try {
      const saved = localStorage.getItem('cooler_air_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save orders to local storage
  useEffect(() => {
    try {
      localStorage.setItem('cooler_air_orders', JSON.stringify(orders));
    } catch (e) {
      console.error('Failed to save order to localStorage', e);
    }
  }, [orders]);

  // Scroll to Order Section
  const scrollToOrder = (product?: Product) => {
    if (product) {
      setSelectedProduct(product);
    }
    const orderElem = document.getElementById('order-section');
    if (orderElem) {
      orderElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll to Products Showcase
  const scrollToProducts = () => {
    const prodElem = document.getElementById('products');
    if (prodElem) {
      prodElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle Order Success
  const handleOrderSuccess = (newOrder: OrderData) => {
    setOrders(prev => [newOrder, ...prev]);
    setSuccessOrder(newOrder);
  };

  // Clear orders in history
  const handleClearOrders = () => {
    setOrders([]);
    localStorage.removeItem('cooler_air_orders');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      
      {/* 1. Header (Top Bar Contract) */}
      <Header
        onOrderClick={() => scrollToOrder()}
        onOpenOrderHistory={() => setShowOrderHistory(true)}
        ordersCount={orders.length}
      />

      <main className="flex-1">
        
        {/* 2. Hero Section */}
        <Hero
          onExploreClick={scrollToProducts}
          onOrderClick={() => scrollToOrder()}
        />

        {/* 3. Flash Sale Countdown Banner */}
        <FlashSaleBanner />

        {/* 4. Products Showcase Section: 3 Dòng Sản Phẩm Tiêu Biểu */}
        <section id="products" className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">
                BỘ SƯU TẬP 2026 · GIẢM GIÁ ĐẾN 29%
              </span>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-1 sm:text-4xl [text-wrap:balance]">
                3 Dòng Sản Phẩm Điều Hòa Tiêu Biểu
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Thiết kế thông minh, không cần lắp đặt phức tạp. Chọn phiên bản tối ưu nhất cho không gian và túi tiền của bạn.
              </p>
            </div>

            {/* 3 Product Cards in Responsive Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
              {PRODUCTS.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isSelected={selectedProduct.id === product.id}
                  onSelect={prod => scrollToOrder(prod)}
                  onViewSpecs={prod => setSpecsModalProduct(prod)}
                />
              ))}
            </div>

          </div>
        </section>

        {/* 5. So Sánh Bảng Tổng Hợp Thông Số (Page 10 of PDF) */}
        <ComparisonTable
          selectedProductId={selectedProduct.id}
          onSelectProduct={prod => scrollToOrder(prod)}
        />

        {/* 6. Feature Highlights: Ưu Điểm Công Nghệ Đột Phá */}
        <FeatureHighlights />

        {/* 7. THE CORE SECTION: Form Đặt Hàng (Trái) & Đánh Giá 4.9★ 1500+ Khách (Phải) */}
        <OrderAndReviewsSection
          selectedProduct={selectedProduct}
          onSelectProduct={setSelectedProduct}
          onOrderSuccess={handleOrderSuccess}
        />

        {/* 8. FAQ: Câu Hỏi Thường Gặp */}
        <FaqSection />

      </main>

      {/* 9. Footer */}
      <Footer />

      {/* 10. Live Recent Purchase Toast */}
      <RecentPurchaseToast />

      {/* 11. Modal: Xem Tem Kỹ Thuật Chi Tiết */}
      <ProductSpecsModal
        product={specsModalProduct}
        onClose={() => setSpecsModalProduct(null)}
        onSelectToBuy={prod => {
          setSelectedProduct(prod);
          scrollToOrder(prod);
        }}
      />

      {/* 12. Modal: Đặt Hàng Thành Công */}
      <OrderSuccessModal
        order={successOrder}
        onClose={() => setSuccessOrder(null)}
        onViewHistory={() => {
          setSuccessOrder(null);
          setShowOrderHistory(true);
        }}
      />

      {/* 13. Modal: Lịch Sử Đơn Đã Đặt */}
      {showOrderHistory && (
        <OrderHistoryModal
          orders={orders}
          onClose={() => setShowOrderHistory(false)}
          onClearOrders={handleClearOrders}
        />
      )}

      {/* 14. Mobile Sticky Bottom CTA Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2.5 shadow-lg flex items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="text-[11px] text-slate-500 font-medium block truncate">
            Đang chọn: <strong className="text-slate-900">{selectedProduct.name}</strong>
          </span>
          <span className="text-base font-black text-rose-600 tabular-nums">
            {formatVND(selectedProduct.price)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="tel:19008899"
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            title="Gọi tư vấn"
          >
            <PhoneCall className="w-4 h-4 text-sky-600" />
          </a>

          <button
            onClick={() => scrollToOrder()}
            className="px-4 py-2.5 bg-gradient-to-r from-rose-600 to-amber-600 text-white font-black text-xs rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Zap className="w-4 h-4 fill-amber-300 text-amber-300" />
            <span>Đặt Mua Ngay</span>
          </button>
        </div>
      </div>

    </div>
  );
}

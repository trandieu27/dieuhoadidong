import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      question: '1. Điều hòa di động CoolAir hoạt động như thế nào? Có khác gì quạt hơi nước?',
      answer:
        'Khác biệt hoàn toàn 100%! Quạt hơi nước chỉ dùng bơm nước lên tấm giấy tổ ong để thổi ra gió ẩm, làm phòng ngột ngạt và nhanh hỏng thiết bị điện tử. CoolAir là ĐIỀU HÒA THỰC THỤ có máy nén lạnh (Block lạnh), giàn lạnh và gas sinh thái R290 tuần hoàn. Máy thổi ra luồng khí mát sâu tới 16°C y hệt điều hòa treo tường, đồng thời hút ẩm giúp không khí khô ráo, trong lành.'
    },
    {
      question: '2. Thoát khí nóng và nước thải như thế nào?',
      answer:
        'Đi kèm theo máy là bộ phụ kiện chính hãng gồm 1 ống mềm ruột gà chịu nhiệt dài 1.5 mét và 1 bộ nẹp trượt chặn khe cửa sổ (phù hợp cả cửa lùa ngang và cửa trượt dọc). Bạn chỉ cần gắn ống vào lưng máy và dẫn đầu kia ra khe cửa sổ. Về nước thải: máy có công nghệ tự bốc hơi ngưng tụ (Self-Evaporating) qua luồng khí nóng ra ngoài nên trong điều kiện thông thường bạn không phải đổ nước hàng ngày.'
    },
    {
      question: '3. Máy có tốn điện không? Mỗi tháng hết bao nhiêu tiền điện?',
      answer:
        'Dòng K7 chỉ tiêu thụ 240W, dòng T1Pro tiêu thụ 400W và dòng G7Pro tiêu thụ 450W. So với điều hòa treo tường thường tiêu thụ từ 1000W – 1500W, CoolAir tiết kiệm hơn 70% điện năng! Nếu bạn bật máy 8 tiếng mỗi đêm, tiền điện chỉ tốn từ 2.500đ đến 4.500đ/đêm (khoảng 80.000đ - 135.000đ/tháng).'
    },
    {
      question: '4. Máy có ồn không? Có thể dùng trong phòng ngủ ban đêm?',
      answer:
        'Độ ồn của CoolAir dao động từ ≤45 dB (mẫu T1Pro) đến 50 dB (mẫu G7Pro), chỉ tương đương tiếng quạt cây số 2 hoặc tiếng thì thầm trong thư viện. Máy có chế độ Ngủ (Sleep Mode) thông minh tự điều chỉnh công suất quạt êm ái, đảm bảo bạn và bé nhỏ có giấc ngủ sâu và yên tĩnh.'
    },
    {
      question: '5. Phòng trọ hoặc phòng ngủ không có cửa sổ thì dùng thế nào?',
      answer:
        'Bạn có thể cho ống thoát khí nóng dẫn ra lỗ thông gió nhà vệ sinh, khe cửa ra vào hoặc quạt hút mùi nhà bếp. Máy rất linh hoạt nhờ trọng lượng nhẹ (từ 8.5kg đến 14kg) và có bánh xe 360°/tay xách để bạn dễ dàng đặt ở bất kỳ góc nào thuận tiện nhất.'
    },
    {
      question: '6. Chính sách bảo hành và đổi trả như thế nào?',
      answer:
        'Sản phẩm được bảo hành chính hãng 24 tháng (2 năm) toàn quốc. Trong 30 ngày đầu tiên nếu máy phát sinh lỗi kỹ thuật do nhà sản xuất, chúng tôi sẽ đổi ngay máy mới 100% tận nhà mà bạn không phải chịu bất kỳ chi phí nào.'
    }
  ];

  return (
    <section id="faq" className="py-16 bg-white border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">
            GIẢI ĐÁP MỌI THẮC MẮC
          </span>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-1 sm:text-4xl [text-wrap:balance]">
            Câu Hỏi Thường Gặp Về Điều Hòa Di Động
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Tổng hợp thông tin giúp bạn hoàn toàn an tâm trước khi lựa chọn sản phẩm.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border border-slate-200 rounded-2xl overflow-hidden transition-all bg-slate-50/60"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-5 text-left font-bold text-slate-900 flex items-center justify-between gap-4 hover:bg-slate-100/70 transition-colors cursor-pointer text-sm sm:text-base"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-sky-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-white">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

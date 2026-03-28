import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MessageCircle } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqData = [
  {
    category: 'Chăm sóc & Tưới nước',
    questions: [
      {
        q: 'Bao lâu thì nên tưới nước cho sen đá một lần?',
        a: 'Tần suất tưới phụ thuộc vào môi trường và thời tiết. Thông thường, bạn nên tưới 1-2 lần/tuần vào mùa hè và 1 lần/tuần vào mùa đông. Nguyên tắc quan trọng nhất là: Chỉ tưới khi đất đã khô hoàn toàn. Hãy dùng que tăm cắm vào đất để kiểm tra độ ẩm trước khi tưới.'
      },
      {
        q: 'Sen đá cần bao nhiêu ánh sáng mỗi ngày?',
        a: 'Sen đá cần nhiều ánh sáng để phát triển tốt và lên màu đẹp. Tốt nhất là 4-6 tiếng nắng trực tiếp mỗi ngày (nắng buổi sáng trước 10h hoặc nắng chiều sau 15h). Tránh nắng gắt giữa trưa vì có thể làm cháy lá.'
      },
      {
        q: 'Tại sao lá sen đá của tôi bị nhăn nheo và mềm?',
        a: 'Lá nhăn nheo và mềm thường là dấu hiệu của việc thiếu nước. Hãy tưới đẫm nước cho cây (tưới từ từ cho đến khi nước chảy ra từ lỗ thoát nước dưới đáy chậu) và quan sát sau 1-2 ngày, lá sẽ căng mọng trở lại.'
      },
      {
        q: 'Làm sao để biết cây bị úng nước?',
        a: 'Khi bị úng nước, lá sen đá sẽ có màu vàng nhạt, trong suốt, mềm nhũn và rất dễ rụng khi chạm nhẹ. Nếu phát hiện tình trạng này, bạn cần ngừng tưới ngay lập tức, mang cây ra nơi thoáng gió và có thể phải thay đất mới khô ráo hơn.'
      }
    ]
  },
  {
    category: 'Vận chuyển & Giao hàng',
    questions: [
      {
        q: 'Cửa hàng có giao hàng toàn quốc không?',
        a: 'Có, chúng tôi nhận giao hàng trên toàn quốc. Đối với các tỉnh thành ngoài TP.HCM, cây sẽ được nhổ rễ, bọc giấy mềm cẩn thận để đảm bảo an toàn trong quá trình vận chuyển (không gửi kèm đất và chậu để tránh dập nát).'
      },
      {
        q: 'Thời gian giao hàng mất bao lâu?',
        a: 'Nội thành TP.HCM: Giao trong vòng 24h. Các tỉnh thành khác: Từ 2-4 ngày làm việc tùy khu vực. Chúng tôi luôn cố gắng xử lý đơn hàng nhanh nhất có thể.'
      },
      {
        q: 'Phí vận chuyển được tính như thế nào?',
        a: 'Phí vận chuyển nội thành TP.HCM đồng giá 25.000đ. Đối với các tỉnh khác, phí ship sẽ được tính dựa trên trọng lượng và biểu phí của đơn vị vận chuyển (thường từ 30.000đ - 45.000đ). Miễn phí vận chuyển cho đơn hàng từ 500.000đ.'
      }
    ]
  },
  {
    category: 'Chính sách Đổi trả',
    questions: [
      {
        q: 'Tôi có thể đổi trả cây nếu không ưng ý không?',
        a: 'Do đặc thù là sản phẩm sinh học, chúng tôi chỉ chấp nhận đổi trả trong trường hợp cây bị hư hỏng, dập nát do quá trình vận chuyển hoặc giao sai giống cây. Vui lòng quay video khi mở hộp để được hỗ trợ nhanh nhất.'
      },
      {
        q: 'Thời hạn yêu cầu đổi trả là bao lâu?',
        a: 'Bạn cần thông báo cho chúng tôi trong vòng 24 giờ kể từ khi nhận được hàng. Sau thời gian này, chúng tôi xin phép từ chối giải quyết khiếu nại về tình trạng cây lúc nhận.'
      }
    ]
  },
  {
    category: 'Bảo hành sức khỏe cây',
    questions: [
      {
        q: 'Cửa hàng có bảo hành cây sống không?',
        a: 'Chúng tôi bảo hành sức khỏe cây trong 7 ngày đầu tiên kể từ khi bạn nhận cây, với điều kiện bạn chăm sóc đúng theo hướng dẫn đính kèm. Nếu cây chết do lỗi bệnh lý từ vườn, chúng tôi sẽ gửi tặng bạn cây mới hoàn toàn miễn phí.'
      },
      {
        q: 'Làm sao để nhận được hỗ trợ khi cây có dấu hiệu bệnh?',
        a: 'Hãy chụp ảnh rõ nét tình trạng cây (chụp tổng thể và chụp cận cảnh phần bị bệnh) và gửi qua Fanpage hoặc Zalo của chúng tôi. Đội ngũ kỹ thuật sẽ chẩn đoán và hướng dẫn bạn cách xử lý kịp thời.'
      }
    ]
  },
  {
    category: 'Phương thức Thanh toán',
    questions: [
      {
        q: 'Cửa hàng chấp nhận những hình thức thanh toán nào?',
        a: 'Chúng tôi chấp nhận thanh toán qua: Chuyển khoản ngân hàng, Ví điện tử MoMo, ZaloPay và Thanh toán khi nhận hàng (COD).'
      },
      {
        q: 'Thanh toán COD có áp dụng cho mọi đơn hàng không?',
        a: 'Thanh toán COD áp dụng cho mọi đơn hàng nội thành TP.HCM. Đối với đơn hàng đi tỉnh, chúng tôi yêu cầu chuyển khoản trước 50% hoặc 100% giá trị đơn hàng để đảm bảo xác nhận mua hàng.'
      }
    ]
  }
];

const FAQPage = () => {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter FAQs based on search query
  const filteredData = faqData.map(category => {
    const filteredQuestions = category.questions.filter(
      q => 
        q.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
        q.a.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return {
      ...category,
      questions: filteredQuestions
    };
  }).filter(category => category.questions.length > 0);

  return (
    <>
      <Helmet>
        <title>Hỏi đáp - Sen nhà đá cành</title>
        <meta name="description" content="Giải đáp các thắc mắc thường gặp về cách chăm sóc sen đá, chính sách giao hàng và bảo hành tại Sen nhà đá cành." />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-muted/50 py-16 md:py-24 border-b border-border">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl md:text-5xl font-bold text-foreground mb-6"
                style={{ letterSpacing: '-0.02em' }}
              >
                Hỏi đáp & Hỗ trợ
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto"
              >
                Tìm kiếm câu trả lời cho những thắc mắc phổ biến nhất về sản phẩm và dịch vụ của chúng tôi.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative max-w-xl mx-auto"
              >
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Tìm kiếm câu hỏi (VD: tưới nước, giao hàng...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-14 text-base rounded-xl bg-background border-border shadow-sm focus-visible:ring-primary"
                />
              </motion.div>
            </div>
          </section>

          {/* FAQ Content */}
          <section className="py-16 md:py-24">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              {filteredData.length > 0 ? (
                <div className="space-y-12">
                  {filteredData.map((category, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.1 }}
                    >
                      <h2 className="text-2xl font-semibold text-foreground mb-6 pb-2 border-b border-border">
                        {category.category}
                      </h2>
                      <Accordion type="multiple" className="w-full space-y-4">
                        {category.questions.map((item, qIdx) => (
                          <AccordionItem 
                            key={qIdx} 
                            value={`item-${idx}-${qIdx}`}
                            className="bg-card border border-border rounded-xl px-6 data-[state=open]:shadow-sm transition-all"
                          >
                            <AccordionTrigger className="text-left font-medium text-card-foreground hover:text-primary hover:no-underline py-5">
                              {item.q}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                              {item.a}
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Không tìm thấy kết quả</h3>
                  <p className="text-muted-foreground">
                    Thử sử dụng các từ khóa khác hoặc liên hệ trực tiếp với chúng tôi.
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Contact CTA */}
          <section className="py-16 bg-muted/30 border-t border-border">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MessageCircle className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Bạn vẫn còn câu hỏi?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Nếu bạn không tìm thấy câu trả lời mình cần, đừng ngần ngại liên hệ với đội ngũ hỗ trợ của chúng tôi. Chúng tôi luôn sẵn sàng giúp đỡ!
              </p>
              <Link to="/contact">
                <Button size="lg" className="rounded-xl px-8">
                  Liên hệ ngay
                </Button>
              </Link>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default FAQPage;
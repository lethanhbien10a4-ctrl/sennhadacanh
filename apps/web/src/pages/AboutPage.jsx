import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Leaf, ShieldCheck, Users } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';

const AboutPage = () => {
  const team = [
    {
      name: 'Minh Anh',
      role: 'Người sáng lập & Chuyên gia thực vật',
      bio: 'Với hơn 10 năm kinh nghiệm nghiên cứu và chăm sóc các loài sen đá, xương rồng.',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80'
    },
    {
      name: 'Hoàng Nam',
      role: 'Quản lý cửa hàng',
      bio: 'Đam mê mang mảng xanh đến mọi không gian sống và làm việc của khách hàng.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80'
    },
    {
      name: 'Thảo Vy',
      role: 'Chuyên viên tư vấn',
      bio: 'Luôn sẵn sàng hỗ trợ và giải đáp mọi thắc mắc về cách chăm sóc cây cảnh.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Giới thiệu - Sen nhà đá cành</title>
        <meta name="description" content="Tìm hiểu về câu chuyện, sứ mệnh và đội ngũ của Sen nhà đá cành - Nơi mang thiên nhiên vào không gian sống của bạn." />
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          {/* Hero Section */}
          <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1591016948624-1ab8b6910464"
                alt="Vườn sen đá xanh mướt"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60 mix-blend-multiply"></div>
            </div>
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
                style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}
              >
                Sen nhà đá cành
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed"
              >
                Hành trình mang vẻ đẹp bền bỉ của thiên nhiên vào từng góc nhỏ trong cuộc sống của bạn.
              </motion.p>
            </div>
          </section>

          {/* Story Section */}
          <section className="py-20 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={{ letterSpacing: '-0.02em' }}>
                    Câu chuyện của chúng tôi
                  </h2>
                  <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                    <p>
                      Bắt đầu từ một khu vườn nhỏ trên sân thượng vào năm 2018, <strong>Sen nhà đá cành</strong> được sinh ra từ tình yêu mãnh liệt dành cho những loài cây nhỏ bé nhưng đầy sức sống. Chúng tôi nhận ra rằng, giữa nhịp sống hối hả của đô thị, một mảng xanh nhỏ bé cũng đủ để xoa dịu tâm hồn.
                    </p>
                    <p>
                      Sứ mệnh của chúng tôi không chỉ là bán cây, mà là trao gửi những "người bạn xanh" khỏe mạnh nhất, cùng với kiến thức và sự tận tâm để bất kỳ ai cũng có thể tự tay chăm sóc một khu vườn mini cho riêng mình.
                    </p>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                    <img 
                      src="https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=800&q=80" 
                      alt="Chăm sóc sen đá" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-8 -left-8 bg-card p-6 rounded-2xl shadow-xl max-w-xs hidden md:block">
                    <p className="text-xl font-bold text-primary mb-2">5+ Năm</p>
                    <p className="text-sm text-muted-foreground">Kinh nghiệm ươm trồng và chăm sóc các giống sen đá quý hiếm.</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Values Section */}
          <section className="py-20 bg-muted/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={{ letterSpacing: '-0.02em' }}>
                  Giá trị cốt lõi
                </h2>
                <p className="text-lg text-muted-foreground">
                  Những nguyên tắc định hướng mọi hoạt động của chúng tôi mỗi ngày.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-card p-8 rounded-2xl shadow-sm border border-border/50 flex gap-6"
                >
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Leaf className="w-7 h-7 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-3">Chất lượng hàng đầu</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Mỗi chậu cây đều được tuyển chọn kỹ lưỡng, ươm trồng trong môi trường tiêu chuẩn trước khi đến tay khách hàng.
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="bg-card p-8 rounded-2xl shadow-sm border border-border/50 flex gap-6"
                >
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Heart className="w-7 h-7 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-3">Tận tâm chăm sóc</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Chúng tôi đồng hành cùng bạn trong suốt quá trình chăm cây, sẵn sàng tư vấn và giải đáp mọi vấn đề 24/7.
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="bg-card p-8 rounded-2xl shadow-sm border border-border/50 flex gap-6"
                >
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                      <ShieldCheck className="w-7 h-7 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-3">Bảo hành uy tín</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Cam kết đổi trả nếu cây gặp vấn đề trong quá trình vận chuyển hoặc trong 7 ngày đầu tiên chăm sóc theo hướng dẫn.
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="bg-card p-8 rounded-2xl shadow-sm border border-border/50 flex gap-6"
                >
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Users className="w-7 h-7 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-3">Cộng đồng yêu cây</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Xây dựng không gian kết nối những người có cùng đam mê, chia sẻ kinh nghiệm và lan tỏa lối sống xanh.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Team Section */}
          <section className="py-20 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={{ letterSpacing: '-0.02em' }}>
                  Đội ngũ của chúng tôi
                </h2>
                <p className="text-lg text-muted-foreground">
                  Những con người đứng sau sự phát triển xanh tươi của Sen nhà đá cành.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {team.map((member, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="group"
                  >
                    <div className="aspect-square rounded-3xl overflow-hidden mb-6 bg-muted">
                      <img 
                        src={member.image} 
                        alt={member.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 grayscale-[20%] group-hover:grayscale-0"
                      />
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground mb-1">{member.name}</h3>
                    <p className="text-primary font-medium mb-4">{member.role}</p>
                    <p className="text-muted-foreground leading-relaxed">{member.bio}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-24 bg-primary/5 border-y border-primary/10">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={{ letterSpacing: '-0.02em' }}>
                Sẵn sàng mang mảng xanh về nhà?
              </h2>
              <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
                Khám phá bộ sưu tập hàng trăm giống sen đá và xương rồng độc đáo đang chờ bạn đón về.
              </p>
              <Link to="/shop">
                <Button size="lg" className="gap-2 text-base px-8 h-14 rounded-xl transition-all duration-200 active:scale-[0.98]">
                  Khám phá cửa hàng
                  <ArrowRight className="w-5 h-5" />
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

export default AboutPage;
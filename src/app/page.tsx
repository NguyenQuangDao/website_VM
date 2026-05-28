"use client";

import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine, RiAwardLine, RiCalendarEventLine, RiGlobalLine, RiLinkedinBoxLine } from "react-icons/ri";
import GlobalCTA from "@/components/GlobalCTA";
import MagicBento from "@/components/react-bits/MagicBento";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/shared/SectionHeading";
import TiltedCard from "@/components/shared/TiltedCard";
import BorderGlow from "@/components/react-bits/BorderGlow";
import { blogPosts, products, services, teamMembers, values, galleryImages, bentoProducts } from "@/lib/site-data";
// import HomeGalleryHub from "@/components/HomeGalleryHub";
import CircularGallery from "@/components/react-bits/CircularGallery";
import DomeGallery from "@/components/react-bits/DomeGallery";
import Stack from "@/components/react-bits/Stack";



import { partners } from "@/lib/site-data";
import InfiniteMarquee from "@/components/shared/InfiniteMarquee";
import { motion } from "framer-motion";

const trustStats = [
  { value: "350+", label: "Events Delivered", icon: RiCalendarEventLine },
  { value: "5+", label: "Countries", icon: RiGlobalLine },
  { value: "50K+", label: "Investors Empowered", icon: RiAwardLine }
];

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } }
};


export default function HomePage() {
  // Map image formats for various components
  const circularItems = galleryImages.map(img => ({ image: img.image, text: img.text }));
  const domeImages = galleryImages.map(img => ({ src: img.image, alt: img.text }));

  const stackCards = galleryImages.map(img => (
    <div key={img.id} className="relative w-full h-full select-none rounded-2xl overflow-hidden border border-white/10 bg-black">
      <Image src={img.image} alt={img.text} fill sizes="(min-width: 768px) 350px, 300px" className="object-cover" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/40 to-transparent p-5">
        <p className="text-body-md font-light text-white leading-snug">{img.text}</p>
      </div>
    </div>
  ));

  const featuredServices = services.slice(0, 4); // Show 4 main services
  const featuredPosts = blogPosts.slice(0, 3);


  return (
    <>
      <Hero />
      <section>
        {/* Partner Logos loop strip at the bottom of the section */}
        <div className="relative z-10 w-full border-t border-white/5 bg-black/40 py-6 backdrop-blur-sm">


          <div className="section-shell">
            <p className="text-center text-micro-cap font-light uppercase tracking-[0.16em] text-white/30 mb-4">
              Trusted by partners worldwide
            </p>
            <InfiniteMarquee speed={25} className="py-2">
              {partners.map((partner) => (
                <span
                  key={partner}
                  className="mx-12 font-heading text-body-lg font-light text-white/40 tracking-wider hover:text-gold transition-colors select-none whitespace-nowrap"
                >
                  {partner}
                </span>
              ))}
            </InfiniteMarquee>
          </div>

          {/* Stat Badges arranged horizontally at the bottom of the main block */}
          <motion.div
            className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
            variants={itemVariants}
          >
            {trustStats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  className="glass-dark flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5 hover:border-gold/20 hover:bg-white/[0.04] transition-all duration-300 shadow-card"
                  key={stat.label}
                >
                  <Icon aria-hidden className="text-gold" size={34} />
                  <div className="text-left">
                    <p className="font-mono text-heading-md font-light leading-none text-white">{stat.value}</p>
                    <p className="text-micro font-light text-white/40 mt-0.5">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>

        </div>
      </section>
      {/* About Section */}
      <section className="bg-black py-20 lg:py-28 relative z-10 border-t border-white/5">
        <div className="section-shell grid gap-12 lg:grid-cols-[0.92fr_1fr] lg:items-center">
          <div className="max-w-xl">
            <SectionHeading
              align="left"
              label="About VINMOC"
              title={
                <>
                  Kiến tạo thịnh vượng <span className="gradient-text">bằng tri thức và công nghệ</span>
                </>
              }
              description="VINMOC Group trang bị cho nhà đầu tư kiến thức, công cụ và hệ thống đúng để đạt được tăng trưởng bền vững trên thị trường tài chính."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {values.slice(0, 4).map((value) => (
                <BorderGlow className="border border-white/5 bg-white/[0.01] p-4 shadow-card hover:border-gold/20 transition-all" key={value.title}>
                  <h3 className="text-heading-sm font-normal text-white">{value.title}</h3>
                  <p className="text-body-md font-light text-white/50 mt-1">{value.description}</p>
                </BorderGlow>
              ))}
            </div>
            <Link className="mt-8 inline-flex items-center gap-2 text-button-sm font-normal text-gold transition-all hover:gap-3" href="/about">
              Learn more
              <RiArrowRightLine aria-hidden size={18} />
            </Link>
          </div>

          <div className="relative">
            {/* <TiltedCard
              imageSrc="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80"
              altText="VINMOC team collaboration"
              containerHeight="520px"
              rotateAmplitude={5}
              scaleOnHover={1.01}
              showTooltip={false}
            /> */}
            <div className="flex justify-center items-center rounded-[16px] relative overflow-hidden">
              <div className="w-[300px] h-[350px] md:w-[400px] md:h-[520px] relative">
                <Stack cards={stackCards} randomRotation sensitivity={50} autoplay={true} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Gallery Section */}
      <section className="bg-black py-20 lg:py-28 text-white border-t border-white/5 relative z-10">
        <div className="section-shell">
          <SectionHeading
            align="center"
            label="Life at VINMOC"
            title={
              <>
                Không gian sáng tạo <span className="gradient-text">tại VINMOC Group</span>
              </>
            }
            description="Môi trường làm việc hiện đại, các hoạt động văn hóa và khoảnh khắc đáng nhớ."
          />
          <div className="w-full h-[450px] md:h-[550px] relative rounded-[16px] overflow-hidden">
            <DomeGallery images={domeImages} segments={30} fit={0.45} minRadius={450} grayscale={false} />
          </div>
          {/* <div className="w-full h-[450px] md:h-[550px] relative rounded-[16px] overflow-hidden">
            <CircularGallery items={circularItems} bend={3.5} scrollSpeed={2} />
          </div>
          <div className="flex justify-center items-center h-[450px] md:h-[550px] rounded-[16px] relative overflow-hidden">
            <div className="w-[300px] h-[380px] md:w-[320px] md:h-[420px] relative">
              <Stack cards={stackCards} randomRotation sensitivity={50} autoplay={true} />
            </div>
          </div> */}
        </div>
      </section>

      {/* Combined Services & Ecosystem Section */}
      <section className="bg-black py-20 text-white lg:py-28 border-t border-white/5 relative z-10 overflow-hidden">
        {/* Decorative background glows */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px] pointer-events-none animate-pulse duration-10000" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-[140px] pointer-events-none" />

        <div className="section-shell">
          <SectionHeading
            inverse
            label="Ecosystem & Services"
            title={
              <>
                Hành trình toàn diện & <span className="gradient-text">Hệ sinh thái VINMOC</span>
              </>
            }
            description="Từ giáo dục, tư vấn chiến lược đến ứng dụng công nghệ tài chính, các giải pháp được thiết kế đồng bộ để đồng hành cùng nhà đầu tư."
          />

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Scientific connection model (sticky on desktop) */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="rounded-[24px] border border-white/5 bg-white/[0.01] p-6 backdrop-blur-md shadow-card">
                <h3 className="text-heading-sm font-normal text-white mb-4">Phương châm phát triển</h3>
                <p className="text-body-md font-light text-white/50 leading-relaxed mb-6">
                  Sự phát triển bền vững của nhà đầu tư được kiến tạo dựa trên ba trụ cột dịch vụ cốt lõi và hệ sinh thái sản phẩm hỗ trợ thực chiến của VINMOC Group.
                </p>
                <div className="space-y-4">
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                      <span className="font-mono text-micro font-medium">01</span>
                    </div>
                    <div>
                      <h4 className="text-body-md font-normal text-white">Trang bị nền tảng</h4>
                      <p className="text-body-sm font-light text-white/40 mt-0.5">Xây dựng tư duy đầu tư bài bản và tri thức hệ thống.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                      <span className="font-mono text-micro font-medium">02</span>
                    </div>
                    <div>
                      <h4 className="text-body-md font-normal text-white">Huấn luyện thực chiến</h4>
                      <p className="text-body-sm font-light text-white/40 mt-0.5">Cá nhân hóa chiến lược đầu tư và kỷ luật hành động.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                      <span className="font-mono text-micro font-medium">03</span>
                    </div>
                    <div>
                      <h4 className="text-body-md font-normal text-white">Công nghệ & Dữ liệu</h4>
                      <p className="text-body-sm font-light text-white/40 mt-0.5">Ứng dụng AI, dashboard thông minh tối ưu quyết định.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Banner */}
              <div className="rounded-[24px] border border-gold/10 bg-gradient-to-br from-gold/[0.03] to-transparent p-6 relative overflow-hidden group shadow-card">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full blur-xl group-hover:bg-gold/10 transition-colors duration-500" />
                <h4 className="text-body-md font-normal text-white">Bắt đầu hành trình đầu tư của bạn</h4>
                <p className="text-body-sm font-light text-white/40 mt-2">
                  Liên hệ ngay với đội ngũ VINMOC để nhận tư vấn lộ trình và giải pháp phù hợp.
                </p>
                <Link
                  className="mt-5 inline-flex items-center gap-2 text-button-sm font-normal text-gold transition-all duration-300 group-hover:gap-3"
                  href="/contact"
                >
                  Kết nối ngay
                  <RiArrowRightLine aria-hidden size={16} />
                </Link>
              </div>

            </div>

            {/* Right Column: Services & Ecosystem Products Grids */}
            <div className="lg:col-span-8 space-y-12">
              {/* Part 1: Strategic Services */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-micro font-light uppercase tracking-[0.14em] text-gold">
                    Ba trụ cột dịch vụ chính
                  </h3>
                  <div className="h-[1px] flex-grow bg-white/5 ml-4" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {featuredServices.map((service, index) => (
                    <Link href="/services" key={service.id} className="block">
                      <BorderGlow className="h-full border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] hover:border-gold/20 transition-all p-1">
                        <div className="group relative flex min-h-[220px] flex-col overflow-hidden rounded-[20px] p-5 justify-between">
                          {service.image ? (
                            <div className="absolute inset-0 opacity-10 transition-opacity duration-500 group-hover:opacity-20">
                              <Image src={service.image} alt="" fill sizes="(min-width: 768px) 300px, 100vw" className="object-cover" />
                              <div className="absolute inset-0 bg-black/95" />
                            </div>
                          ) : null}
                          <div className="relative z-10">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-micro font-light text-white/30">
                                0{index + 1}
                              </span>
                              <span className="text-gold font-mono text-micro uppercase tracking-wider">
                                {service.shortDescription}
                              </span>
                            </div>
                            <h4 className="mt-3 text-heading-md font-normal text-white">{service.title}</h4>
                            <p className="mt-2 text-body-md font-light leading-relaxed text-white/50 line-clamp-3">
                              {service.description}
                            </p>
                          </div>
                          <div className="relative z-10 mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-button-sm text-gold/80 group-hover:text-gold transition-colors duration-300">
                            <span>Chi tiết dịch vụ</span>
                            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                          </div>
                        </div>
                      </BorderGlow>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Part 2: Product Ecosystem */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-micro font-light uppercase tracking-[0.14em] text-gold">
                    Hệ sinh thái sản phẩm
                  </h3>
                  <div className="h-[1px] flex-grow bg-white/5 ml-4" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {bentoProducts.map((item, index) => (
                    <Link aria-label={item.title} href={item.href} key={item.title} className="block">
                      <BorderGlow className="h-full border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] hover:border-gold/20 transition-all p-1">
                        <div className="group relative flex min-h-[220px] flex-col overflow-hidden rounded-[20px] p-5 justify-between">
                          {item.image ? (
                            <div className="absolute inset-0 opacity-10 transition-opacity duration-500 group-hover:opacity-20">
                              <Image src={item.image} alt="" fill sizes="(min-width: 768px) 300px, 100vw" className="object-cover" />
                              <div className="absolute inset-0 bg-black/95" />
                            </div>
                          ) : null}
                          <div className="relative z-10">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-micro font-light text-white/30">
                                0{index + 1}
                              </span>
                              <span className="text-gold font-mono text-micro uppercase tracking-wider">
                                {item.tag}
                              </span>
                            </div>
                            <h4 className="mt-3 text-heading-md font-normal text-white">{item.title}</h4>
                            <p className="mt-2 text-body-md font-light leading-relaxed text-white/50 line-clamp-3">
                              {item.subtitle}
                            </p>
                          </div>
                          <div className="relative z-10 mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-button-sm text-gold/80 group-hover:text-gold transition-colors duration-300">
                            <span>Khám phá sản phẩm</span>
                            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                          </div>
                        </div>
                      </BorderGlow>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Trust Hub Section */}
      <section className="bg-black py-20 lg:py-28 text-white border-t border-white/5 relative z-10">
        <div className="section-shell">
          <SectionHeading
            label="Trust hub"
            title={
              <>
                Tin tức, đội ngũ và tín hiệu niềm tin trong <span className="gradient-text">một hệ sinh thái</span>
              </>
            }
            description="Home giữ vai trò tổng quan, còn từng route riêng giúp người dùng đi sâu vào nội dung phù hợp."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="grid gap-5 md:grid-cols-3">
              {featuredPosts.map((post) => (
                <article className="group overflow-hidden rounded-[22px] border border-white/5 bg-white/[0.01] shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/20" key={post.id}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={post.coverImage} alt={post.title} fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-micro-cap font-normal uppercase tracking-[0.08em] text-black">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-heading-sm font-normal leading-snug text-white group-hover:text-gold transition-colors">{post.title}</h3>
                    <p className="mt-3 line-clamp-2 text-body-md font-light leading-relaxed text-white/50">{post.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>

            <BorderGlow className="rounded-[24px] border border-white/5 bg-white/[0.01] p-6 text-white shadow-card-lg flex flex-col justify-between">
              <div>
                <p className="text-micro font-light uppercase tracking-[0.14em] text-gold">Team preview</p>
                <h3 className="mt-4 text-display-md font-light leading-tight">Core team dẫn dắt hệ sinh thái VINMOC</h3>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {teamMembers.map((member) => (
                    <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4 flex flex-col justify-between" key={member.id}>
                      <div>
                        <p className="text-body-md font-normal text-white">{member.name}</p>
                        <p className="mt-1 text-micro font-light text-white/40">{member.role}</p>
                      </div>
                      <a href={member.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center text-white/30 hover:text-gold transition-colors">
                        <RiLinkedinBoxLine size={18} />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
              <Link className="mt-7 inline-flex items-center gap-2 text-button-sm font-normal text-gold transition-all hover:gap-3" href="/team">
                Explore team
                <RiArrowRightLine aria-hidden size={18} />
              </Link>
            </BorderGlow>
          </div>
        </div>
      </section>

      <GlobalCTA />
    </>
  );
}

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
            <div className="flex justify-center items-center h-[550px] md:h-[550px] rounded-[16px] relative overflow-hidden">
              <div className="w-[400px] h-[480px] md:w-[320px] md:h-[420px] relative">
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

      {/* Services Section */}
      <section className="bg-black py-20 text-white lg:py-28 border-t border-white/5 relative z-10">
        <div className="section-shell">
          <SectionHeading
            inverse
            label="Services"
            title={
              <>
                Ba trụ cột giúp nhà đầu tư <span className="gradient-text">phát triển bền vững</span>
              </>
            }
            description="Từ giáo dục đầu tư, tư vấn/huấn luyện đến công nghệ tài chính, các dịch vụ được thiết kế để tạo một hành trình thống nhất."
          />
          <MagicBento
            className="mt-12"
            items={featuredServices.map((service) => ({
              title: service.title,
              subtitle: service.shortDescription,
              description: service.description,
              href: "/services",
              image: service.image,
              meta: "VINMOC service"
            }))}
            variant="dark"
          />
        </div>
      </section>

      {/* Ecosystem Section */}
      <section className="bg-black py-20 lg:py-28 text-white border-t border-white/5 relative z-10">
        <div className="section-shell">
          <SectionHeading
            align="center"
            label="Ecosystem"
            title={
              <>
                Hệ sinh thái sản phẩm <span className="gradient-text">VINMOC Group</span>
              </>
            }
            description="Mỗi sản phẩm giữ một vai trò trong hành trình tri thức, công nghệ và cộng đồng đầu tư."
          />

          {/* Custom 3-Column Bento Grid Layout matching mockups */}
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {bentoProducts.map((item, index) => (
              <Link aria-label={item.title} className={`${item.colSpan} block`} href={item.href} key={item.title}>
                <BorderGlow className="h-full border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] hover:border-gold/20 transition-all p-1">
                  <div className="group relative flex min-h-[300px] lg:h-full flex-col overflow-hidden rounded-[22px] p-6 justify-between">
                    {item.image ? (
                      <div className="absolute inset-0 opacity-20 transition-opacity duration-500 group-hover:opacity-30">
                        <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                        <div className="absolute inset-0 bg-black/80" />
                      </div>
                    ) : null}

                    <div className="relative z-10 flex h-full flex-col justify-between gap-12">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gold">
                          <span className="font-heading text-body-lg font-light">{item.tag.slice(0, 1)}</span>
                        </div>
                        <span className="font-mono text-micro font-light text-white/30">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <div>
                        <p className="text-micro font-light uppercase tracking-[0.12em] text-gold">{item.tag}</p>
                        <h3 className="mt-2 text-heading-md font-normal text-white leading-snug">{item.title}</h3>
                        <p className="mt-2 text-body-md font-light leading-relaxed text-white/50">{item.subtitle}</p>
                      </div>

                      <div className="mt-auto pt-6">
                        <span className="inline-flex items-center gap-2 text-button-sm font-normal text-gold transition-all duration-300 group-hover:gap-3">
                          Explore
                          <span aria-hidden>→</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </BorderGlow>
              </Link>
            ))}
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

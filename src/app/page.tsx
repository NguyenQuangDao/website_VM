import Image from "next/image";
import Link from "next/link";
import { RiArrowRightLine } from "react-icons/ri";
import GlobalCTA from "@/components/GlobalCTA";
import MagicBento from "@/components/react-bits/MagicBento";
import LogoLoop from "@/components/react-bits/LogoLoop";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import StatGrid from "@/components/shared/StatGrid";
import TiltedCard from "@/components/shared/TiltedCard";
import { blogPosts, partners, products, services, stats, teamMembers, values } from "@/lib/site-data";

export default function HomePage() {
  const featuredServices = services.slice(0, 3);
  const featuredPosts = blogPosts.slice(0, 3);

  return (
    <>
      <PageHero
        title="Empowering Global Investors Through Knowledge & Technology"
        description="Trao quyền cho nhà đầu tư toàn cầu kiến tạo sự thịnh vượng bằng tri thức, hệ thống đào tạo và công nghệ tài chính hiện đại."
        primaryLabel="Book a Meeting"
        primaryHref="/contact"
        secondaryLabel="Explore"
        secondaryHref="/ecosystem"
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80"
        stat={{ value: "350+", label: "Sự kiện, workshop và chương trình cộng đồng" }}
      />

      <section className="-mt-14 bg-white pb-20">
        <div className="section-shell relative z-20">
          <StatGrid stats={stats} />
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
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
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {values.slice(0, 4).map((value) => (
                <div className="rounded-[18px] border border-black/[0.06] bg-white p-4 shadow-card" key={value}>
                  <p className="font-heading text-sm font-black text-ink-heading">{value}</p>
                </div>
              ))}
            </div>
            <Link className="mt-8 inline-flex items-center gap-2 text-sm font-black text-gold-dark transition-all hover:gap-3" href="/about">
              Learn more
              <RiArrowRightLine aria-hidden size={18} />
            </Link>
          </div>

          <TiltedCard
            imageSrc="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80"
            altText="VINMOC team collaboration"
            containerHeight="560px"
            rotateAmplitude={7}
            scaleOnHover={1.02}
            showTooltip={false}
          />
        </div>
      </section>

      <section className="bg-navy-deep py-20 text-white lg:py-28">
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

      <section className="bg-[#f7f8fb] py-20 lg:py-28">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.78fr_1fr] lg:items-end">
            <SectionHeading
              align="left"
              label="Ecosystem"
              title={
                <>
                  Hệ sinh thái sản phẩm <span className="gradient-text">VINMOC Group</span>
                </>
              }
              description="Mỗi sản phẩm giữ một vai trò trong hành trình tri thức, công nghệ và cộng đồng đầu tư."
            />
            <LogoLoop logos={partners} />
          </div>
          <MagicBento
            className="mt-12"
            items={products.map((product) => ({
              title: product.name,
              subtitle: product.tag,
              description: product.description,
              href: "/ecosystem",
              image: product.image,
              meta: "Product"
            }))}
          />
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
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
                <article className="group overflow-hidden rounded-[22px] border border-black/[0.06] bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover" key={post.id}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={post.coverImage} alt={post.title} fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-[10px] font-black uppercase tracking-[0.08em] text-navy">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading text-base font-bold leading-snug text-ink-heading">{post.title}</h3>
                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-ink-body">{post.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="rounded-[24px] border border-black/[0.06] bg-navy p-6 text-white shadow-card-lg">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-gold">Team preview</p>
              <h3 className="mt-4 font-heading text-3xl font-black leading-tight">Core team dẫn dắt hệ sinh thái VINMOC</h3>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {teamMembers.map((member) => (
                  <div className="rounded-[18px] border border-white/10 bg-white/[0.055] p-4" key={member.id}>
                    <p className="font-heading text-sm font-bold text-white">{member.name}</p>
                    <p className="mt-1 text-xs text-white/50">{member.role}</p>
                  </div>
                ))}
              </div>
              <Link className="mt-7 inline-flex items-center gap-2 text-sm font-black text-gold transition-all hover:gap-3" href="/team">
                Explore team
                <RiArrowRightLine aria-hidden size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <GlobalCTA />
    </>
  );
}

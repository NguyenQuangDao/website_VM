import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { RiArrowLeftLine, RiCalendarLine, RiUserLine } from "react-icons/ri";
import { blogPosts } from "@/lib/site-data";
import PageHero from "@/components/shared/PageHero";
import GlobalCTA from "@/components/GlobalCTA";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <PageHero
        title={post.title}
        description={post.excerpt}
        primaryLabel="Back to Blog"
        primaryHref="/blog"
        image={post.coverImage}
        stat={{
          value: post.category,
          label: `Published: ${post.publishedAt}`
        }}
        vantaBackground="clouds2"
      />

      <article className="bg-black py-20 lg:py-28 text-white relative z-10">
        <div className="section-shell max-w-3xl mx-auto">
          {/* Back button */}
          <Link href="/blog" className="inline-flex items-center gap-2 text-button-sm text-gold hover:underline mb-8">
            <RiArrowLeftLine size={16} />
            Back to Articles
          </Link>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 border-b border-white/10 pb-6 mb-8 text-white/50 text-body-md font-light">
            <div className="flex items-center gap-2">
              <RiCalendarLine size={16} className="text-gold" />
              <span>{post.publishedAt}</span>
            </div>
            <div className="flex items-center gap-2">
              <RiUserLine size={16} className="text-gold" />
              <span>By {post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-gold/10 border border-gold/20 px-3 py-1 text-micro-cap font-normal uppercase tracking-wider text-gold">
                {post.category}
              </span>
            </div>
          </div>

          {/* Article Body */}
          <div className="prose prose-invert prose-gold max-w-none text-body-lg font-light leading-relaxed text-white/70 space-y-6">
            <p>
              Hành trình xây dựng kiến thức và áp dụng các công cụ công nghệ tài chính hiện đại là yếu tố cốt lõi mang lại hiệu suất đầu tư bền vững. Tại VINMOC Group, chúng tôi liên tục nghiên cứu và cập nhật bối cảnh kinh tế toàn cầu để cung cấp những thông tin giá trị nhất cho cộng đồng nhà đầu tư.
            </p>
            <p>
              Mỗi bài viết, hội thảo hay dòng sản phẩm đều phản ánh tâm huyết của đội ngũ chuyên gia nhằm trang bị đầy đủ ba trụ cột: Mindset (Tư duy), Skill (Kỹ năng) và Tools (Công cụ).
            </p>
            
            <h3 className="text-display-lg text-white font-normal mt-10 leading-snug">
              Kiến tạo tương lai với công nghệ & dữ liệu đầu tư
            </h3>
            
            <p>
              Các giải pháp hiện đại như Ebila AI giúp tự động hóa quá trình phân tích tín hiệu thị trường, giúp nhà đầu tư tiết kiệm hàng giờ tra cứu thông tin thủ công. Đồng thời, tư duy quản trị rủi ro được lồng ghép sâu vào từng tính năng sẽ giữ an toàn cho danh mục đầu tư trong những giai đoạn thị trường biến động mạnh.
            </p>

            <blockquote className="border-l-2 border-gold pl-4 italic text-white/90 my-8">
              "Tri thức và kỷ luật là chìa khóa duy nhất mang lại hiệu suất vượt trội và sự an tâm tuyệt đối trên thị trường tài chính."
            </blockquote>

            <p>
              Chúng tôi tin rằng việc chia sẻ kiến thức đầu tư chuẩn mực sẽ tạo lập nên một thế hệ nhà đầu tư bản lĩnh, tự tin kiến tạo sự thịnh vượng bền vững cho bản thân và cộng đồng xã hội.
            </p>

            {/* Render tags */}
            <div className="pt-8 border-t border-white/5 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="text-micro font-light text-white/40 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>

      <GlobalCTA />
    </>
  );
}

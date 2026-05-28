export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://vinmoc.com";

export type NavItem = {
  label: string;
  href: string;
};

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

export type Service = {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  image: string;
  ctaLabel: string;
  ctaHref: string;
};

export type Product = {
  id: string;
  name: string;
  tag: string;
  description: string;
  image: string;
  ctaHref: string;
};

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  category: "News" | "Events" | "Community" | "Education";
  tags: string[];
  author: string;
  publishedAt: string;
  status: "draft" | "published";
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  position: string;
  avatar: string;
  bio: string;
  experience: string[];
  socialLinks: {
    linkedin?: string;
    facebook?: string;
    youtube?: string;
    website?: string;
  };
};

export type JobPosition = {
  id: string;
  title: string;
  department: string;
  location: string;
  workType: "onsite" | "hybrid" | "remote";
  level: string;
  description: string;
  requirements: string[];
  benefits: string[];
  deadline?: string;
  status: "open" | "closed";
};

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Ecosystem", href: "/ecosystem" },
  { label: "Team", href: "/team" },
  { label: "Blog", href: "/blog" },
  { label: "Career", href: "/career" },
  { label: "Contact", href: "/contact" }
];

export const stats: Stat[] = [
  { value: 350, suffix: "+", label: "Sự kiện" },
  { value: 5, suffix: "+", label: "Quốc gia" },
  { value: 50000, suffix: "+", label: "Nhà đầu tư" },
  { value: 5000, suffix: "+", label: "Nhà đầu tư ưu tú" }
];

export const services: Service[] = [
  {
    id: "investment-education",
    title: "Investment Education",
    slug: "investment-education",
    shortDescription: "Knowledge is power",
    description: "Hệ thống hóa kiến thức đầu tư thành lộ trình học rõ ràng, dễ theo dõi và có thể áp dụng theo từng giai đoạn phát triển.",
    benefits: ["Lộ trình từ nền tảng đến nâng cao", "Workshop và coaching thực hành", "Cộng đồng học tập liên tục"],
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&q=80",
    ctaLabel: "Explore",
    ctaHref: "/contact"
  },
  {
    id: "investment-consulting",
    title: "Investment Consulting",
    slug: "investment-consulting",
    shortDescription: "Personalized advisory",
    description: "Đồng hành cá nhân hóa để tối ưu chiến lược, quản trị rủi ro và duy trì kỷ luật trong hành trình đầu tư dài hạn.",
    benefits: ["Cá nhân hóa theo mục tiêu", "Tối ưu hiệu suất đầu tư", "Quản trị rủi ro dài hạn"],
    image: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=1200&q=80",
    ctaLabel: "Book a Meeting",
    ctaHref: "/contact"
  },
  {
    id: "investment-coaching",
    title: "Investment Coaching",
    slug: "investment-coaching",
    shortDescription: "Mindset, skill, tools",
    description: "Các chương trình huấn luyện giúp nhà đầu tư xây dựng tư duy, kỹ năng phân tích và hệ thống hành động nhất quán.",
    benefits: ["Mindset đầu tư bền vững", "Kỹ năng phân tích thị trường", "Coaching và sự kiện offline"],
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
    ctaLabel: "Learn more",
    ctaHref: "/contact"
  },
  {
    id: "financial-technology",
    title: "Financial Technology",
    slug: "financial-technology",
    shortDescription: "AI-powered tools",
    description: "Ứng dụng công nghệ tài chính, AI và dashboard dữ liệu để hỗ trợ nhà đầu tư cập nhật bối cảnh thị trường.",
    benefits: ["AI và bản tin tín hiệu", "Dashboard dữ liệu", "Công cụ hỗ trợ phân tích"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
    ctaLabel: "Explore",
    ctaHref: "/ecosystem"
  },
  {
    id: "trading-technology",
    title: "Trading Technology",
    slug: "trading-technology",
    shortDescription: "Tools for market context",
    description: "Các công cụ hỗ trợ theo dõi, phân tích và ra quyết định trong bối cảnh thị trường thay đổi liên tục.",
    benefits: ["Cập nhật bối cảnh nhanh", "Hỗ trợ phân tích dữ liệu", "Kết nối với hệ sinh thái Ebila"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    ctaLabel: "Learn more",
    ctaHref: "/ecosystem"
  },
  {
    id: "social-responsibility",
    title: "Social Responsibility",
    slug: "social-responsibility",
    shortDescription: "Creating community value",
    description: "Các hoạt động cộng đồng và trách nhiệm xã hội giúp VINMOC tạo thêm giá trị ngoài phạm vi đào tạo và công nghệ.",
    benefits: ["Hoạt động cộng đồng", "Giá trị dài hạn", "Kết nối nhà đầu tư"],
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1200&q=80",
    ctaLabel: "Learn more",
    ctaHref: "/blog"
  }
];

export const products: Product[] = [
  {
    id: "ebila-net",
    name: "ebila.net",
    tag: "E-learning",
    description: "Nền tảng học đầu tư với khóa học, video, bài học và lộ trình phát triển kỹ năng.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&q=80",
    ctaHref: "/contact"
  },
  {
    id: "ebila-ai",
    name: "ebila.ai",
    tag: "AI Signals",
    description: "Bản tin tín hiệu và công nghệ AI hỗ trợ phân tích, cập nhật bối cảnh thị trường.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80",
    ctaHref: "/contact"
  },
  {
    id: "offline-courses",
    name: "Khóa học offline",
    tag: "Workshop",
    description: "Các chương trình huấn luyện, coaching, sự kiện đào tạo và kết nối cộng đồng.",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&q=80",
    ctaHref: "/contact"
  },
  {
    id: "advisory-coaching",
    name: "Tư vấn & huấn luyện",
    tag: "Advisory",
    description: "Đồng hành cá nhân hóa, tối ưu hiệu suất đầu tư và quản trị rủi ro dài hạn.",
    image: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=1200&q=80",
    ctaHref: "/contact"
  }
];

export const timelineItems: TimelineItem[] = [
  { year: "2017", title: "VINMOC Founded", description: "VINMOC was founded with a mission to educate and empower investors." },
  { year: "2019", title: "Global Programs", description: "Expanded to international markets and launched global programs." },
  { year: "2021", title: "Fintech Launch", description: "Launched fintech products and investment solutions." },
  { year: "2023", title: "Scale", description: "Reached 50K+ investors and 5+ countries." },
  { year: "2024+", title: "Future of Investing", description: "Scaling our ecosystem and building the future of investing." }
];

export type ValueItem = {
  title: string;
  description: string;
};

export const values: ValueItem[] = [
  { title: "Integrity", description: "We operate with transparency and uphold the highest standards." },
  { title: "Excellence", description: "We pursue excellence in everything we do for our clients and partners." },
  { title: "Innovation", description: "We embrace technology and new ideas to create better solutions." },
  { title: "Impact", description: "We are committed to creating long-term positive impact." }
];


export const culturePoints = [
  "Tinh thần học tập liên tục",
  "Tư duy hệ thống",
  "Đồng hành cùng cộng đồng",
  "Đổi mới bằng công nghệ",
  "Tôn trọng giá trị dài hạn"
];

export const teamMembers: TeamMember[] = [
  {
    id: "michael-nguyen",
    name: "Michael Nguyen",
    role: "Founder & CEO",
    position: "Founder & CEO",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    bio: "Co-founded and directs strategy for the VINMOC ecosystem.",
    experience: ["Founder", "CEO", "Strategy"],
    socialLinks: { linkedin: "https://linkedin.com" }
  },
  {
    id: "linh-tran",
    name: "Linh Tran",
    role: "Chief Investment Officer",
    position: "Chief Investment Officer",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
    bio: "Manages investment portfolios and asset management strategies.",
    experience: ["Portfolio", "Advisory", "CIO"],
    socialLinks: { linkedin: "https://linkedin.com" }
  },
  {
    id: "david-le",
    name: "David Le",
    role: "Head of Research",
    position: "Head of Research",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80",
    bio: "Leads research and market analysis divisions.",
    experience: ["Research", "Analysis", "Data"],
    socialLinks: { linkedin: "https://linkedin.com" }
  },
  {
    id: "anna-pham",
    name: "Anna Pham",
    role: "Head of Operations",
    position: "Head of Operations",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80",
    bio: "Coordinates operations, partnerships and business developments.",
    experience: ["Operations", "Partnerships", "COO"],
    socialLinks: { linkedin: "https://linkedin.com" }
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: "ebila-ai-investor-assistant",
    title: "Ebila AI - Trợ thủ đắc lực cho nhà đầu tư",
    slug: "ebila-ai-tro-thu-dau-tu",
    excerpt: "Khám phá cách trí tuệ nhân tạo Ebila hỗ trợ nhà đầu tư phân tích thị trường và ra quyết định kỷ luật hơn.",
    coverImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80",
    category: "Education",
    tags: ["Ebila AI", "Technology"],
    author: "VINMOC Group",
    publishedAt: "2024-03-15",
    status: "published"
  },
  {
    id: "sustainable-investing",
    title: "Chiến lược đầu tư bền vững trong thời kỳ biến động",
    slug: "chien-luoc-dau-tu-ben-vung",
    excerpt: "Những nguyên tắc giúp nhà đầu tư giữ vững tâm lý và tối ưu quyết định trong giai đoạn thị trường không ổn định.",
    coverImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80",
    category: "News",
    tags: ["Investment", "Mindset"],
    author: "VINMOC Group",
    publishedAt: "2024-03-10",
    status: "published"
  },
  {
    id: "vinmoc-workshop-hcm",
    title: "VINMOC tổ chức hội thảo đầu tư tại TP.HCM",
    slug: "vinmoc-hoi-thao-dau-tu-tphcm",
    excerpt: "Sự kiện quy tụ nhà đầu tư với chủ đề Mindset - Skill - Tools cho hành trình phát triển bền vững.",
    coverImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
    category: "Events",
    tags: ["Workshop", "Community"],
    author: "VINMOC Group",
    publishedAt: "2024-03-05",
    status: "published"
  },
  {
    id: "cashching-kids-community",
    title: "Cashching Kids và hoạt động cộng đồng",
    slug: "cashching-kids-community",
    excerpt: "Góc nhìn về các hoạt động cộng đồng, giáo dục tài chính và trách nhiệm xã hội trong hệ sinh thái VINMOC.",
    coverImage: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1200&q=80",
    category: "Community",
    tags: ["Community", "Education"],
    author: "VINMOC Group",
    publishedAt: "2024-02-22",
    status: "published"
  }
];

export const jobs: JobPosition[] = [
  {
    id: "investment-expert-pool",
    title: "Investment Expert Talent Pool",
    department: "Investment",
    location: "Việt Nam / Quốc tế",
    workType: "hybrid",
    level: "Experienced",
    description: "Dành cho chuyên gia có kinh nghiệm nghiên cứu, đào tạo hoặc đồng hành cùng nhà đầu tư.",
    requirements: ["Tư duy hệ thống", "Nền tảng thị trường tài chính", "Khả năng truyền đạt rõ ràng"],
    benefits: ["Tham gia hệ sinh thái giáo dục đầu tư", "Làm việc cùng đội ngũ chuyên môn", "Cơ hội phát triển sản phẩm toàn cầu"],
    status: "open"
  },
  {
    id: "education-program-pool",
    title: "Education Program Talent Pool",
    department: "Education",
    location: "Việt Nam",
    workType: "hybrid",
    level: "Mid/Senior",
    description: "Dành cho nhân sự xây dựng chương trình đào tạo, workshop và trải nghiệm học tập.",
    requirements: ["Kinh nghiệm đào tạo hoặc vận hành chương trình", "Kỹ năng tổ chức nội dung", "Tư duy lấy học viên làm trung tâm"],
    benefits: ["Tham gia các sự kiện đào tạo", "Đóng góp vào cộng đồng học tập", "Lộ trình phát triển cùng VINMOC"],
    status: "open"
  },
  {
    id: "fintech-product-pool",
    title: "Fintech Product Talent Pool",
    department: "Technology",
    location: "Remote / Hybrid",
    workType: "hybrid",
    level: "Mid/Senior",
    description: "Dành cho nhân sự sản phẩm, dữ liệu hoặc công nghệ quan tâm đến fintech và AI.",
    requirements: ["Tư duy sản phẩm", "Quan tâm dữ liệu và AI", "Khả năng phối hợp với chuyên gia đầu tư"],
    benefits: ["Xây dựng sản phẩm Ebila AI", "Môi trường công nghệ tài chính", "Cơ hội thử nghiệm sản phẩm mới"],
    status: "open"
  }
];

export const faqs: FAQItem[] = [
  {
    question: "VINMOC Group cung cấp những dịch vụ nào?",
    answer: "VINMOC tập trung vào tư vấn đầu tư, huấn luyện đầu tư và công nghệ tài chính thông qua các sản phẩm như ebila.net, ebila.ai và chương trình offline."
  },
  {
    question: "Tôi có thể đăng ký tư vấn đầu tư như thế nào?",
    answer: "Bạn có thể dùng trang Contact, chọn nhu cầu tư vấn đầu tư và đội ngũ VINMOC sẽ phản hồi để sắp xếp buổi trao đổi phù hợp."
  },
  {
    question: "Các khóa huấn luyện phù hợp với ai?",
    answer: "Chương trình phù hợp với nhà đầu tư cá nhân, học viên mới, người muốn hệ thống hóa kiến thức và đội nhóm cần nâng cao năng lực phân tích thị trường."
  },
  {
    question: "Ebila AI là gì?",
    answer: "Ebila AI là một phần trong hệ sinh thái công nghệ tài chính của VINMOC, hướng tới bản tin tín hiệu và công cụ hỗ trợ phân tích thị trường."
  },
  {
    question: "VINMOC có chương trình hợp tác/affiliate không?",
    answer: "Có. Các đối tác, affiliate, đơn vị tài chính, truyền thông hoặc đào tạo có thể gửi thông tin qua trang Contact để đội ngũ VINMOC đánh giá cơ hội hợp tác."
  }
];

export const circularItems = [
  {
    image: "https://images.unsplash.com/photo-1501167786229-bb89016d6a09?w=600&q=80",
    text: "Morning Class"
  },
  {
    image: "https://images.unsplash.com/photo-1519168066313-e0f641064e8a?w=600&q=80",
    text: "Trading Masterclass"
  },
  {
    image: "https://images.unsplash.com/photo-1512295727288-f02b78929e4a?w=600&q=80",
    text: "Community Event"
  },
  {
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
    text: "Team Building"
  },
  {
    image: "https://images.unsplash.com/photo-1576269434978-e751891231a1?w=600&q=80",
    text: "Weekend Workshop"
  }
];

export const galleryImages = [
  {
    id: "h1",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    text: "Hội thảo Công nghệ Tài chính VINMOC",
    height: 600
  },
  {
    id: "h2",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
    text: "Tech Lab hiện đại & tiện nghi",
    height: 800
  },
  {
    id: "h3",
    image: "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?w=800&q=80",
    text: "Phiên họp Core Team & Đối tác",
    height: 700
  },
  {
    id: "h4",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80",
    text: "Hợp tác phát triển chiến lược toàn cầu",
    height: 900
  },
  {
    id: "h5",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
    text: "Môi trường làm việc trẻ trung năng động",
    height: 600
  },
  {
    id: "h6",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80",
    text: "Lễ ký kết phát triển ebila.net",
    height: 750
  }
];


// Custom Bento layout mapping for Ecosystem
export const bentoProducts = [
  {
    title: "VINMOC Academy",
    subtitle: "Structured learning paths from beginner to advanced.",
    tag: "Academy",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80",
    href: "/ecosystem",
    colSpan: "lg:row-span-2"
  },
  {
    title: "VINMOC Research",
    subtitle: "Market insights and actionable reports.",
    tag: "Research",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80",
    href: "/ecosystem",
    colSpan: "lg:col-span-1"
  },
  {
    title: "VINMOC Connect",
    subtitle: "Events, communities and networking opportunities.",
    tag: "Connect",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    href: "/ecosystem",
    colSpan: "lg:col-span-1"
  },
  {
    title: "VINMOC Invest",
    subtitle: "Smart investment solutions for long-term growth.",
    tag: "Invest",
    image: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=600&q=80",
    href: "/ecosystem",
    colSpan: "lg:row-span-2"
  }
];

export const partners = ["CME Group", "HKEX", "SGX Group", "Refinitiv", "Nasdaq", "Morningstar"];

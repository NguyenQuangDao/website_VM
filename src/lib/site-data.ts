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
  content?: string;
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
  { label: "Events", href: "/events" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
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
    image: "/images/media/image1.png",
    ctaLabel: "Explore",
    ctaHref: "/contact"
  },
  {
    id: "investment-consulting",
    title: "Investment Consulting",
    slug: "investment-consulting",
    shortDescription: "Personalized advisory",
    description: "Tối đa hoá hiệu suất đầu tư cá nhân hoá cho từng khách hàng.",
    benefits: ["Cá nhân hóa theo mục tiêu", "Tối ưu hiệu suất đầu tư", "Quản trị rủi ro dài hạn"],
    image: "/images/media/image2.png",
    ctaLabel: "Book a Meeting",
    ctaHref: "/contact"
  },
  {
    id: "investment-coaching",
    title: "Investment Coaching",
    slug: "investment-coaching",
    shortDescription: "Mindset, skill, tools",
    description: "Các chương trình chia sẻ, huấn luyện nhằm nâng cao kỹ năng phân tích cho nhà đầu tư.",
    benefits: ["Mindset đầu tư bền vững", "Kỹ năng phân tích thị trường", "Coaching và sự kiện offline"],
    image: "/images/media/image3.png",
    ctaLabel: "Learn more",
    ctaHref: "/contact"
  },
  {
    id: "financial-technology",
    title: "Financial Technology",
    slug: "financial-technology",
    shortDescription: "AI-powered tools",
    description: "Công cụ hỗ trợ đắc lực cho nhà đầu tư cá nhân và doanh nghiệp.",
    benefits: ["AI và bản tin tín hiệu", "Dashboard dữ liệu", "Công cụ hỗ trợ phân tích"],
    image: "/images/media/image4.png",
    ctaLabel: "Explore",
    ctaHref: "/services"
  },
  {
    id: "trading-technology",
    title: "Trading Technology",
    slug: "trading-technology",
    shortDescription: "Tools for market context",
    description: "Các công cụ hỗ trợ theo dõi, phân tích và ra quyết định trong bối cảnh thị trường thay đổi liên tục.",
    benefits: ["Cập nhật bối cảnh nhanh", "Hỗ trợ phân tích dữ liệu", "Kết nối với hệ sinh thái Ebila"],
    image: "/images/media/image5.png",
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
    image: "/images/media/image6.png",
    ctaLabel: "Learn more",
    ctaHref: "/blog"
  }
];

export const products: Product[] = [
  {
    id: "ebila-net",
    name: "ebila.net",
    tag: "E-learning",
    description: "NO SKILL NO LIFE\nChuỗi những chuyên đề video chia sẻ kĩ năng, công thức và kinh nghiệm thành công trên thị trường đầu tư tài chính. Video dễ hiểu, dễ tiếp cận, kết hợp cả lý thuyết và thực hành được đúc kết từ hơn 10 năm đào tạo về đầu tư tài chính của chuyên gia Phạm Thành Biên, người đã đã kiến tạo nên hàng ngàn nhà đầu tư thành công tại Việt Nam.",
    image: "/images/media/image7.png",
    ctaHref: "/contact"
  },
  {
    id: "ebila-ai",
    name: "ebila.ai",
    tag: "AI Signals",
    description: "NO LIMITS JUST PROFITS\nSản phẩm cung cấp giải pháp về đầu tư tài chính với những chiến lược đầu từ hằng ngày trên rất nhiều mã sản phẩm giao dịch. Đây là một sản phẩm AI được chúng tôi nghiên cứu và phát triển dựa trên những kiến thức và sự huấn luyện của chuyên gia tài chính Phạm Thành Biên - người có 20 năm kinh nghiệm thành công trên thị trường đầu tư tài chính.",
    image: "/images/media/image8.png",
    ctaHref: "/contact"
  },
  {
    id: "cashching",
    name: "Cashching",
    tag: "Technical Convergence",
    description: "Học chưa xong tiền đã về\nChương trình tổng hợp kiến thức phân tích từ cơ bản đến chuyên sâu, được hệ thống và có quy trình học bài bản theo phương pháp hội tụ kỹ thuật. 3 mảng kiến thức tập trung: tìm vùng Hội tụ kỹ thuật, Quản trị vốn, Quản trị cảm xúc.",
    image: "/images/media/cashching.jpg",
    ctaHref: "/contact"
  },
  {
    id: "maximize-profits",
    name: "Tối đa hoá lợi nhuận",
    tag: "Annual Program",
    description: "Chương trình offline thường niên được diễn ra trong 2 ngày liên tục. Trong chương trình, các nhà đầu tư được tiếp cận những góc nhìn quan trọng về đồng hồ kinh tế và chu kỳ kinh tế, qua đó hiểu rõ cách nền kinh tế vận động theo từng giai đoạn và ảnh hưởng của nó đến các loại tài sản. Bên cạnh phần phân tích vĩ mô, chương trình cũng hướng dẫn cách ứng dụng phương pháp hội tụ kỹ thuật để xác định các vùng giá tiềm năng trên thị trường.",
    image: "/images/media/image10.png",
    ctaHref: "/contact"
  }
];

export const timelineItems: TimelineItem[] = [
  { year: "2015", title: "VINMOC Founded", description: "Thành lập từ năm 2015" },
  { year: "2019", title: "Ebila Born", description: "Ebila được khai sinh" },
  { year: "2021", title: "Online Programs", description: "Tổ chức chương trình Online với 3000 người tham dự" },
  { year: "2023", title: "Youtube Silver", description: "nhận nút Bạc Youtube" },
  { year: "2025", title: "Ebila AI", description: "Ebila AI ra đời" },
  { year: "2026", title: "Globalizing", description: "Toàn cầu hoá sản phẩm" }
];

export type ValueItem = {
  title: string;
  description: string;
};

export const values: ValueItem[] = [
  { title: "Human Convergence", description: "Human Convergence - Considering people as the center of all development." },
  { title: "Prosperosity", description: "Prosperosity - Prosperity encompasses various aspects of life, not just financial but also quality of life: health, relationships, spirituality, and happiness." },
  { title: "Stability", description: "Stability - Building sustainable prosperity, every investment activity of ours is characterized by meticulous, precise, and robust calculations." },
  { title: "Accompany", description: "Accompany - Accompanying you on the path to success and prosperity." },
  { title: "Sincerity", description: "Sincerity - Sincerity is the foundation for building meaningful relationships and creating strong communities." },
  { title: "Inspiration", description: "Inspiration - It's not only about knowledge; but also inspiring and sharing values with thousands of global investors, and improving the community" }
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
    id: "pham-thanh-bien",
    name: "Phạm Thành Biên",
    role: "Founder",
    position: "Founder",
    avatar: "/images/committed_staff/image1.jpg",
    bio: "Founder of the VINMOC ecosystem.",
    experience: ["Founder", "Strategy", "Advisory"],
    socialLinks: { facebook: "https://facebook.com" }
  },
  {
    id: "nguyen-lan",
    name: "Nguyễn Lan",
    role: "Director",
    position: "Director",
    avatar: "/images/committed_staff/image2.jpg",
    bio: "Director at VINMOC Group.",
    experience: ["Management", "Operations", "Director"],
    socialLinks: { facebook: "https://facebook.com" }
  },
  {
    id: "thanh-tran",
    name: "Thanh Trần",
    role: "Manager",
    position: "Manager",
    avatar: "/images/committed_staff/image3.jpg",
    bio: "Manager at VINMOC Group.",
    experience: ["Management", "Operations"],
    socialLinks: { facebook: "https://facebook.com" }
  },
  {
    id: "the-hoa",
    name: "Thế Hoà",
    role: "Manager",
    position: "Manager",
    avatar: "/images/committed_staff/image4.jpg",
    bio: "Manager at VINMOC Group.",
    experience: ["Management", "Operations"],
    socialLinks: { facebook: "https://facebook.com" }
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: "ebila-ai-pioneer",
    title: "Ebila AI – Trợ Thủ Trí Tuệ Nhân Tạo Tiên Phong Dành Cho Nhà Đầu Tư Thế Hệ Mới",
    slug: "ebila-ai-tro-thu-tri-tue-nhan-tao-tien-phong",
    excerpt: "Sự hội tụ giữa dữ liệu lớn, sức mạnh AI và các phương pháp quản trị tài chính...",
    coverImage: "/images/media/image15.png",
    category: "News",
    tags: ["Ebila AI", "AI", "Công nghệ"],
    author: "VINMOC Group",
    publishedAt: "2025-09-01",
    status: "published"
  },
  {
    id: "long-bien-marathon-2024",
    title: "Long Biên marathon 2024",
    slug: "long-bien-marathon-2024",
    excerpt: "Vinmoc tham dự giải Long Biên Marathon 2024 để chinh phục những thử thách và giới hạn của bản thân...",
    coverImage: "/images/media/image16.png",
    category: "Community",
    tags: ["Marathon", "Long Biên", "Sự kiện"],
    author: "VINMOC Group",
    publishedAt: "2024-10-28",
    status: "published"
  },
  {
    id: "million-journey-k21",
    title: "Hành trình triệu đô K21 – Hành trình vượt ngưỡng và nâng cấp bản thân",
    slug: "hanh-trinh-trieu-do-k21-hanh-trinh-vuot-nguong",
    excerpt: "Đây là một sự kiện đặc biệt kết hợp giữa hành trình chinh phục đỉnh Fansipan – nóc nhà Đông Dương...",
    coverImage: "/images/media/image17.png",
    category: "Events",
    tags: ["Fansipan", "Hành trình triệu đô", "Team Building"],
    author: "VINMOC Group",
    publishedAt: "2024-10-15",
    status: "published"
  },
  {
    id: "running-marathons",
    title: "Các giải chạy bộ Tiền Phong, Long Biên",
    slug: "cac-giai-chay-bo-tien-phong-long-bien",
    excerpt: "VINMOC đồng hành cùng các hoạt động rèn luyện thể chất thông qua các giải chạy Tiền Phong Marathon và Long Biên Marathon.",
    coverImage: "/images/media/image18.png",
    category: "Community",
    tags: ["Chạy bộ", "Cộng đồng"],
    author: "VINMOC Group",
    publishedAt: "2024-10-20",
    status: "published"
  },
  {
    id: "maximize-profits-event",
    title: "Sự kiện Tối đa hoá lợi nhuận",
    slug: "su-kien-toi-da-hoa-loi-nhuan",
    excerpt: "Hội thảo chuyên sâu giúp nhà đầu tư thiết lập chiến lược tối ưu và kỷ luật trong quản lý danh mục tài sản.",
    coverImage: "/images/media/image19.png",
    category: "Education",
    tags: ["Hội thảo", "Tài chính"],
    author: "VINMOC Group",
    publishedAt: "2024-11-05",
    status: "published"
  },
  {
    id: "cashching-kids",
    title: "Cashching Kids",
    slug: "cashching-kids",
    excerpt: "Chương trình giáo dục tư duy tài chính sớm dành cho thế hệ tương lai.",
    coverImage: "/images/media/image20.png",
    category: "Education",
    tags: ["Giáo dục", "Trẻ em"],
    author: "VINMOC Group",
    publishedAt: "2024-02-22",
    status: "published"
  },
  {
    id: "charity-programs",
    title: "Các chương trình từ thiện",
    slug: "cac-chuong-trinh-tu-thien",
    excerpt: "Lan tỏa yêu thương và chia sẻ trách nhiệm xã hội cùng các hoạt động thiện nguyện thiết thực của VINMOC.",
    coverImage: "/images/media/image21.png",
    category: "Community",
    tags: ["Từ thiện", "Cộng đồng"],
    author: "VINMOC Group",
    publishedAt: "2024-12-25",
    status: "published"
  },
  {
    id: "mountain-climbing",
    title: "Các chương trình leo núi: Fansipan, Nhìu Cồ San, Putaleng",
    slug: "cac-chuong-trinh-leo-nui",
    excerpt: "Vượt qua giới hạn bản thân, rèn luyện bản lĩnh tại các đỉnh núi Fansipan, Nhìu Cồ San, Putaleng cùng đội ngũ.",
    coverImage: "/images/media/image22.png",
    category: "Community",
    tags: ["Leo núi", "Team Building"],
    author: "VINMOC Group",
    publishedAt: "2025-01-10",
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
    image: "/images/media/image23.png",
    text: "Morning Class"
  },
  {
    image: "/images/media/image24.png",
    text: "Trading Masterclass"
  },
  {
    image: "/images/media/image25.png",
    text: "Community Event"
  },
  {
    image: "/images/media/image26.png",
    text: "Team Building"
  },
  {
    image: "/images/media/image27.png",
    text: "Weekend Workshop"
  }
];

export const galleryImages = [
  {
    id: "h1",
    image: "/images/media/image123.png",
    text: "Hội thảo Công nghệ Tài chính VINMOC",
    height: 600
  },
  {
    id: "h2",
    image: "/images/media/image124.png",
    text: "Tech Lab hiện đại & tiện nghi",
    height: 800
  },
  {
    id: "h3",
    image: "/images/media/image125.png",
    text: "Phiên họp Core Team & Đối tác",
    height: 700
  },
  {
    id: "h4",
    image: "/images/media/image126.png",
    text: "Hợp tác phát triển chiến lược toàn cầu",
    height: 900
  },
  {
    id: "h5",
    image: "/images/media/image127.png",
    text: "Môi trường làm việc trẻ trung năng động",
    height: 600
  },
  {
    id: "h6",
    image: "/images/media/image128.png",
    text: "Lễ ký kết phát triển ebila.net",
    height: 750
  },
  {
    id: "h7",
    image: "/images/media/image129.png",
    text: "Đội ngũ chuyên gia nghiên cứu thị trường",
    height: 650
  },
  {
    id: "h8",
    image: "/images/media/image130.png",
    text: "Hệ thống máy chủ vận hành Ebila AI",
    height: 850
  },
  {
    id: "h9",
    image: "/images/media/image131.png",
    text: "Lớp đào tạo thực chiến hàng tuần",
    height: 700
  },
  {
    id: "h10",
    image: "/images/media/image132.png",
    text: "Hoạt động Team Building ngoài trời",
    height: 900
  },
  {
    id: "h11",
    image: "/images/media/image133.png",
    text: "Hội thảo chuyên sâu về quản trị rủi ro",
    height: 600
  },
  {
    id: "h12",
    image: "/images/media/image134.png",
    text: "Gặp gỡ và chia sẻ cùng cộng đồng nhà đầu tư",
    height: 800
  },
  {
    id: "h13",
    image: "/images/media/image135.png",
    text: "Không gian làm việc chung sáng tạo",
    height: 750
  },
  {
    id: "h14",
    image: "/images/media/image136.png",
    text: "Thảo luận chiến lược Ebila Trading",
    height: 600
  },
  {
    id: "h15",
    image: "/images/media/image137.png",
    text: "Buổi Coaching 1-1 cùng chuyên gia",
    height: 850
  },
  {
    id: "h16",
    image: "/images/media/image138.png",
    text: "Lễ vinh danh thành viên xuất sắc",
    height: 700
  },
  {
    id: "h17",
    image: "/images/media/image139.png",
    text: "Hội nghị khách hàng thường niên",
    height: 900
  },
  {
    id: "h18",
    image: "/images/media/image140.png",
    text: "Nghiên cứu ứng dụng Fintech toàn cầu",
    height: 800
  },
  {
    id: "h19",
    image: "/images/media/image41.png",
    text: "Phân tích xu hướng thị trường tài chính",
    height: 750
  },
  {
    id: "h20",
    image: "/images/media/image42.png",
    text: "Giao lưu văn hóa doanh nghiệp",
    height: 600
  },
  {
    id: "h21",
    image: "/images/media/image43.png",
    text: "Hội thảo chuyển đổi số quốc gia",
    height: 850
  },
  {
    id: "h22",
    image: "/images/media/image44.png",
    text: "Đào tạo nhân sự chất lượng cao",
    height: 700
  },
  {
    id: "h23",
    image: "/images/media/image45.png",
    text: "Gặp gỡ đối tác chiến lược Châu Âu",
    height: 900
  },
  {
    id: "h24",
    image: "/images/media/image46.png",
    text: "Ứng dụng blockchain trong quản trị",
    height: 650
  },
  {
    id: "h25",
    image: "/images/media/image47.png",
    text: "Kỷ niệm ngày thành lập công ty",
    height: 800
  },
  {
    id: "h26",
    image: "/images/media/image48.png",
    text: "Hội nghị thượng đỉnh Fintech",
    height: 700
  },
  {
    id: "h27",
    image: "/images/media/image49.png",
    text: "Góc làm việc sáng tạo đầy cảm hứng",
    height: 600
  },
  {
    id: "h28",
    image: "/images/media/image50.png",
    text: "Khóa học phân tích kỹ thuật chuyên sâu",
    height: 850
  },
  {
    id: "h29",
    image: "/images/media/image51.png",
    text: "Chia sẻ kinh nghiệm giao dịch thực tế",
    height: 750
  },
  {
    id: "h30",
    image: "/images/media/image52.png",
    text: "Lễ ra mắt sản phẩm công nghệ mới",
    height: 900
  },
  {
    id: "h31",
    image: "/images/media/image53.png",
    text: "Họp báo công bố hợp tác quốc tế",
    height: 650
  },
  {
    id: "h32",
    image: "/images/media/image54.png",
    text: "Giải thưởng Thương hiệu Uy tín",
    height: 800
  },
  {
    id: "h33",
    image: "/images/media/image55.png",
    text: "Trải nghiệm văn phòng xanh VINMOC",
    height: 700
  },
  {
    id: "h34",
    image: "/images/media/image56.png",
    text: "Phiên thảo luận bàn tròn công nghệ",
    height: 600
  },
  {
    id: "h35",
    image: "/images/media/image57.png",
    text: "Buổi thuyết trình dự án khởi nghiệp",
    height: 850
  },
  {
    id: "h36",
    image: "/images/media/image58.png",
    text: "Chào đón thành viên mới gia nhập",
    height: 750
  },
  {
    id: "h37",
    image: "/images/media/image60.png",
    text: "Lễ ký kết biên bản ghi nhớ hợp tác",
    height: 900
  },
  {
    id: "h38",
    image: "/images/media/image61.png",
    text: "Hoạt động thiện nguyện vì cộng đồng",
    height: 650
  },
  {
    id: "h39",
    image: "/images/media/image62.png",
    text: "Hội thảo trực tuyến webinar toàn cầu",
    height: 800
  },
  {
    id: "h40",
    image: "/images/media/image63.png",
    text: "Không gian thư giãn của nhân viên",
    height: 700
  },
  {
    id: "h41",
    image: "/images/media/image64.png",
    text: "Lớp học tư duy tài chính cho trẻ em",
    height: 600
  },
  {
    id: "h42",
    image: "/images/media/image65.png",
    text: "Workshop thiết kế giao diện UX/UI",
    height: 850
  },
  {
    id: "h43",
    image: "/images/media/image66.png",
    text: "Đêm tiệc tri ân khách hàng thân thiết",
    height: 750
  },
  {
    id: "h44",
    image: "/images/media/image67.png",
    text: "Học tập và chia sẻ kiến thức mỗi ngày",
    height: 900
  },
  {
    id: "h45",
    image: "/images/media/image68.png",
    text: "Nghiên cứu mô hình định giá tài sản",
    height: 650
  },
  {
    id: "h46",
    image: "/images/media/image69.png",
    text: "Giao dịch mô phỏng trên sàn Ebila",
    height: 800
  },
  {
    id: "h47",
    image: "/images/media/image70.png",
    text: "Lễ trao chứng chỉ tốt nghiệp khóa học",
    height: 700
  },
  {
    id: "h48",
    image: "/images/media/image71.png",
    text: "Họp chiến lược phát triển 5 năm tới",
    height: 600
  },
  {
    id: "h49",
    image: "/images/media/image72.png",
    text: "Kiểm thử hệ thống an ninh mạng",
    height: 850
  },
  {
    id: "h50",
    image: "/images/media/image73.png",
    text: "Giao lưu thể thao nâng cao sức khỏe",
    height: 750
  }
];


// Custom Bento layout mapping for Ecosystem
export const bentoProducts = [
  {
    title: "VINMOC Academy",
    subtitle: "Structured learning paths from beginner to advanced.",
    tag: "Academy",
    image: "/images/media/image34.png",
    href: "/ecosystem",
    colSpan: "lg:row-span-2"
  },
  {
    title: "VINMOC Research",
    subtitle: "Market insights and actionable reports.",
    tag: "Research",
    image: "/images/media/image35.png",
    href: "/ecosystem",
    colSpan: "lg:col-span-1"
  },
  {
    title: "VINMOC Connect",
    subtitle: "Events, communities and networking opportunities.",
    tag: "Connect",
    image: "/images/media/image36.png",
    href: "/ecosystem",
    colSpan: "lg:col-span-1"
  },
  {
    title: "VINMOC Invest",
    subtitle: "Smart investment solutions for long-term growth.",
    tag: "Invest",
    image: "/images/media/image37.png",
    href: "/ecosystem",
    colSpan: "lg:row-span-2"
  }
];

export const partners = ["Fxpro", "Keap", "Amazone", "Ebila", "Cashching"];

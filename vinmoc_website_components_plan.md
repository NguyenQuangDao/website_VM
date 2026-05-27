# VINMOC Group Website — Detailed Component & Page Plan

> Mục tiêu: xây dựng website doanh nghiệp VINMOC Group theo định vị thương hiệu tài chính — công nghệ — giáo dục đầu tư, truyền tải rõ năng lực, hệ sinh thái sản phẩm, lịch sử phát triển, đội ngũ, đối tác, tuyển dụng và kênh liên hệ/hợp tác.

---

## 1. Tổng quan định vị website

### 1.1. Vai trò của website

Website VINMOC Group cần đóng vai trò là:

- **Corporate website**: giới thiệu công ty, tầm nhìn, sứ mệnh, giá trị cốt lõi, lịch sử, thành tựu.
- **Brand hub**: thể hiện hệ sinh thái thương hiệu/sản phẩm như Ebila, Ebila AI, các khóa học offline, bản tin tín hiệu.
- **Trust hub**: chứng minh độ tin cậy thông qua thành tựu, đối tác, khách hàng, chứng chỉ, báo chí, testimonial.
- **Conversion hub**: dẫn người dùng đến form liên hệ, booking, tuyển dụng, hợp tác, landing page sản phẩm.
- **Content hub**: nơi đăng tin tức, sự kiện, bài viết thương hiệu, hoạt động cộng đồng.

### 1.2. Định vị thương hiệu đề xuất

Thông điệp chính nên xoay quanh:

> **Empowering global investors to achieve prosperity through knowledge and technology in the financial markets.**

Bản tiếng Việt:

> **Trao quyền cho nhà đầu tư toàn cầu kiến tạo sự thịnh vượng bằng tri thức và công nghệ trên thị trường tài chính.**

Có thể dùng thêm các biến thể:

- **Đồng hành cùng nhà đầu tư toàn cầu kiến tạo sự thịnh vượng bằng tri thức và công nghệ.**
- **Kết nối tri thức, công nghệ và cộng đồng để giúp nhà đầu tư phát triển bền vững.**

### 1.3. Nhóm người dùng chính

Website cần phục vụ 3 nhóm người dùng:

1. **Khách hàng**
   - Nhà đầu tư cá nhân.
   - Học viên.
   - Các quỹ đầu tư.
   - Người quan tâm tới tài chính, đầu tư, công nghệ tài chính.

2. **Đối tác**
   - Sàn giao dịch.
   - Công ty tài chính.
   - Công ty quản lý quỹ.
   - Đơn vị đào tạo, truyền thông, công nghệ.

3. **Nhân sự/ứng viên**
   - Người tìm kiếm cơ hội nghề nghiệp.
   - Chuyên gia đầu tư, giảng viên, nhân sự công nghệ, marketing, sales.
   - Cộng tác viên/affiliate.

---

## 2. Kiến trúc sitemap đề xuất

```txt
/
├── Home
├── About us
├── Services
│   ├── Tư vấn đầu tư
│   ├── Huấn luyện đầu tư
│   ├── Công nghệ tài chính
│   └── Landing page sản phẩm
├── Ecosystem
│   ├── ebila.net
│   ├── ebila.ai
│   ├── Khóa học offline
│   └── Bản tin tín hiệu
├── Blog
│   ├── Tin tức
│   ├── Sự kiện
│   ├── Hoạt động cộng đồng
│   └── Bài viết thương hiệu
├── Our Team
├── Career
├── Partnership
├── Contact
└── Legal / Security / Certificates
```

### 2.1. Navigation chính

Header nên có các menu:

- Home
- About
- Services
- Ecosystem
- Blog
- Team
- Career
- Contact

CTA nổi bật:

- **Book a Meeting**
- **Become a Partner**
- **Join VINMOC**

---

## 3. Global Layout Components

### 3.1. Header / Navigation

#### Chức năng

- Logo VINMOC.
- Menu desktop.
- Mobile drawer.
- CTA chính.
- Language switcher: VI / EN.
- Sticky khi scroll.
- Hiệu ứng đổi nền khi scroll: transparent ở hero, solid/glass khi xuống nội dung.

#### Thành phần UI

- `Logo`
- `DesktopNav`
- `MobileMenuButton`
- `MobileDrawer`
- `LanguageSwitcher`
- `PrimaryCTA`
- `HeaderScrollState`

#### Nội dung menu

```txt
Home
About us
Services
Ecosystem
Blog
Team
Career
Contact
```

#### Yêu cầu UX

- Menu rõ ràng, dễ đọc.
- CTA nổi bật nhưng không quá chói.
- Trên mobile, drawer phải có spacing lớn, dễ bấm.
- Dropdown cho Services và Ecosystem nếu có nhiều landing page.

---

### 3.2. Footer

#### Chức năng

- Tổng hợp thông tin công ty.
- Internal links.
- Social links.
- Liên hệ nhanh.
- Đăng ký nhận tin.
- Chứng chỉ/chính sách bảo mật.

#### Thành phần UI

- `FooterBrandBlock`
- `FooterNavigationColumns`
- `FooterContactInfo`
- `FooterSocialLinks`
- `NewsletterSubscribeForm`
- `SecurityCertificates`
- `CopyrightBar`

#### Cột footer đề xuất

1. Company
   - About us
   - Our team
   - Career
   - Contact

2. Services
   - Investment Consulting
   - Investment Coaching
   - Financial Technology
   - Booking

3. Ecosystem
   - Ebila E-learning
   - Ebila AI
   - Offline Courses
   - Signal Newsletter

4. Resources
   - Blog
   - Events
   - News
   - FAQ

---

### 3.3. Global CTA Section

Dùng lại ở cuối các trang quan trọng.

#### Nội dung đề xuất

- Headline: **Ready to grow with VINMOC Group?**
- Subheadline: **Kết nối với chúng tôi để khám phá giải pháp đầu tư, đào tạo và công nghệ tài chính phù hợp với bạn.**
- CTA:
  - Book a Meeting
  - Contact Us
  - Become a Partner

---

### 3.4. Form Components

Cần xây dựng form dùng chung:

- `ContactForm`
- `CareerApplyForm`
- `PartnershipForm`
- `BookingForm`
- `NewsletterForm`

#### Field tiêu chuẩn

- Họ và tên
- Email
- Số điện thoại
- Vai trò: nhà đầu tư / đối tác / ứng viên / khác
- Nhu cầu
- Nội dung chi tiết
- Upload CV, nếu là form tuyển dụng
- Consent checkbox: đồng ý chính sách bảo mật

#### State cần có

- Default
- Focus
- Error
- Loading
- Success
- Disabled

---

## 4. Home Page Plan

Home là trang quan trọng nhất, cần thể hiện nhanh: VINMOC là ai, làm gì, vì sao đáng tin, hệ sinh thái gồm gì và người dùng nên hành động gì tiếp theo.

### 4.1. Home Hero Section

#### Mục tiêu

Tạo ấn tượng đầu tiên mạnh mẽ, thể hiện VINMOC là công ty tài chính — công nghệ — giáo dục đầu tư mang tầm quốc tế.

#### Nội dung đề xuất

Headline:

> **Empowering Global Investors Through Knowledge & Technology**

Subheadline:

> VINMOC Group đồng hành cùng nhà đầu tư toàn cầu kiến tạo sự thịnh vượng bền vững bằng tri thức, hệ thống đào tạo và công nghệ tài chính hiện đại.

CTA:

- Khám phá hệ sinh thái
- Book a Meeting

Visual:

- Biểu tượng toàn cầu/trái đất.
- Mạng lưới kết nối tài chính.
- Hình ảnh “tứ trụ” nếu thương hiệu sử dụng concept này.
- Có thể dùng 3D globe, particle network, line chart abstract, hoặc luxury financial grid.

#### Component

- `HomeHero`
- `HeroBadge`
- `HeroHeadline`
- `HeroDescription`
- `HeroCTAGroup`
- `HeroStatsMini`
- `HeroVisual`

---

### 4.2. Company Introduction Section

#### Nội dung

VINMOC Group là nơi giúp hàng triệu nhà đầu tư tăng trưởng kết quả đầu tư một cách bền vững, bằng cách trang bị kiến thức, công cụ và hệ thống đúng để đạt được thịnh vượng lâu dài.

#### Layout

- 2 cột:
  - Cột trái: headline + mô tả.
  - Cột phải: hình ảnh công ty / video / cards giá trị.

#### Component

- `CompanyIntroSection`
- `IntroTextBlock`
- `IntroMediaCard`
- `MissionPreviewCard`

---

### 4.3. Business Areas Section

#### Mục tiêu

Giải thích 3 lĩnh vực kinh doanh chính.

#### 3 card chính

1. **Tư vấn đầu tư**
   - Tối đa hóa hiệu suất đầu tư cá nhân hóa cho từng khách hàng.
   - CTA: Xem dịch vụ tư vấn.

2. **Huấn luyện đầu tư**
   - Chương trình chia sẻ, huấn luyện nhằm nâng cao kỹ năng phân tích cho nhà đầu tư.
   - CTA: Khám phá chương trình huấn luyện.

3. **Công nghệ tài chính**
   - Công cụ hỗ trợ nhà đầu tư cá nhân và doanh nghiệp theo xu hướng thị trường mới nhất.
   - CTA: Xem giải pháp công nghệ.

#### Component

- `BusinessAreasSection`
- `BusinessAreaCard`
- `IconBadge`
- `CardCTA`

---

### 4.4. Why Choose Us Section

#### 3 lý do chính

1. **Hệ thống**
   - Hệ thống hóa kiến thức thành lộ trình bài bản, giúp nhà đầu tư định hình con đường phát triển.

2. **Bền vững**
   - Tập trung vào tư duy nền tảng cốt lõi, ưu tiên giá trị dài hạn hơn lợi ích ngắn hạn.

3. **Công nghệ**
   - Hỗ trợ nhà đầu tư bằng công nghệ hiện đại, cập nhật theo xu hướng thị trường.

#### Layout

Có thể dùng dạng sticky scroll:

- Bên trái: headline cố định.
- Bên phải: từng lý do xuất hiện khi scroll.
- Mỗi card có icon + title + mô tả + ảnh minh họa.

#### Component

- `WhyChooseUsSection`
- `ReasonCard`
- `StickyReasonScroll`
- `ReasonVisual`

---

### 4.5. Ecosystem / Product Section

#### Mục tiêu

Giới thiệu hệ sinh thái sản phẩm và thương hiệu.

#### Nội dung

- `ebila.net` — E-learning.
- `ebila.ai` — Bản tin tín hiệu / AI.
- Khóa học offline.
- Các sản phẩm/dịch vụ tư vấn, huấn luyện, công nghệ.

#### Component

- `EcosystemSection`
- `EcosystemProductCard`
- `ProductLogo`
- `ProductTag`
- `ProductCTA`

#### Internal link

Mỗi sản phẩm cần dẫn tới:

- Landing page riêng.
- Blog/event liên quan.
- Form booking/tư vấn.

---

### 4.6. Achievements Section

#### Dữ liệu chính

- Tài Chính Thông Minh trên Info TV.
- Hơn 350+ sự kiện đã được tổ chức.
- Có mặt ở 5+ quốc gia.
- Hỗ trợ hơn 50,000+ nhà đầu tư.
- Cộng đồng 5,000 nhà đầu tư ưu tú.
- 2023 nhận nút Bạc YouTube.

#### Layout

- Dạng number counter.
- Có thể thêm timeline hoặc logo báo chí.
- Mỗi thành tựu có mô tả ngắn.

#### Component

- `AchievementsSection`
- `AnimatedCounter`
- `AchievementCard`
- `MediaMentionCard`
- `AwardBadge`

---

### 4.7. Clients & Partners Section

#### Khách hàng/đối tác tiêu biểu

- FxPro
- Keap
- Amazon
- Ebila
- Cashching

#### Layout

- Logo grid.
- Infinite marquee.
- Case study card nếu có dữ liệu.

#### Component

- `PartnersSection`
- `LogoMarquee`
- `PartnerLogoCard`
- `PartnerCaseStudyPreview`

---

### 4.8. News / Blog Preview Section

#### Mục tiêu

Hiển thị bài viết, sự kiện nổi bật.

#### Loại nội dung

- Tin tức công ty.
- Sự kiện đầu tư.
- Hoạt động cộng đồng.
- Hoạt động thể thao, từ thiện, leo núi.
- Ebila AI tại Thái Lan, Dubai.

#### Component

- `BlogPreviewSection`
- `FeaturedPostCard`
- `PostGrid`
- `CategoryPill`
- `ViewAllPostsCTA`

---

### 4.9. Team Preview Section

#### Mục tiêu

Giới thiệu core team / leader team.

#### Nội dung

- Ảnh chân dung.
- Tên.
- Chức danh.
- Kinh nghiệm.
- Social links.

#### Component

- `TeamPreviewSection`
- `TeamMemberCard`
- `SocialLinks`
- `ViewTeamCTA`

---

### 4.10. Testimonials Section

#### Mục tiêu

Tăng độ tin cậy từ khách hàng/học viên/đối tác.

#### Nội dung

- Quote.
- Tên khách hàng.
- Vai trò.
- Công ty/tổ chức.
- Ảnh/avatar.
- Rating nếu phù hợp.

#### Component

- `TestimonialsSection`
- `TestimonialCard`
- `TestimonialCarousel`

---

### 4.11. FAQ Section

#### Câu hỏi gợi ý

1. VINMOC Group cung cấp những dịch vụ nào?
2. Tôi có thể đăng ký tư vấn đầu tư như thế nào?
3. Các khóa huấn luyện phù hợp với ai?
4. Ebila AI là gì?
5. VINMOC có chương trình hợp tác/affiliate không?
6. Làm thế nào để ứng tuyển vào VINMOC?

#### Component

- `FAQSection`
- `AccordionItem`

---

### 4.12. Security / Certificates Section

#### Nội dung

- Chứng chỉ bảo mật website.
- Chứng nhận đối tác.
- Chính sách bảo mật.
- Cam kết minh bạch dữ liệu.

#### Component

- `SecurityCertificatesSection`
- `CertificateCard`
- `TrustBadge`

---

## 5. About Us Page Plan

Trang About cần thể hiện chiều sâu: lịch sử, văn hóa, tầm nhìn, sứ mệnh, giá trị, thành tựu, đối tác, testimonial.

### 5.1. About Hero

#### Nội dung

Headline:

> **Building Sustainable Prosperity for Global Investors**

Subheadline:

> Từ năm 2015, VINMOC Group phát triển hệ sinh thái tri thức, đào tạo và công nghệ để đồng hành cùng nhà đầu tư trên hành trình tăng trưởng bền vững.

---

### 5.2. Company Timeline

#### Các mốc lịch sử

- **2015**: Thành lập VINMOC.
- **2019**: Ebila được khai sinh.
- **2021**: Tổ chức chương trình online với 3,000 người tham dự.
- **2023**: Nhận nút Bạc YouTube.
- **2025**: Ebila AI ra đời.
- **2026**: Toàn cầu hóa sản phẩm.

#### Component

- `TimelineSection`
- `TimelineItem`
- `TimelineYear`
- `TimelineMedia`

---

### 5.3. Vision / Mission / Core Values

#### Tầm nhìn

Trở thành hệ sinh thái tri thức và công nghệ tài chính hàng đầu, đồng hành cùng nhà đầu tư toàn cầu.

#### Sứ mệnh

Trang bị cho nhà đầu tư kiến thức, hệ thống và công cụ phù hợp để đạt được tăng trưởng bền vững.

#### Giá trị cốt lõi

- **Together to Success**
- **Partnership**
- **Community**
- **Sustainability**
- **Prosperity**

#### Component

- `VisionMissionSection`
- `CoreValueGrid`
- `CoreValueCard`

---

### 5.4. Corporate Culture Section

#### Nội dung

- Tinh thần học tập liên tục.
- Tư duy hệ thống.
- Đồng hành cùng cộng đồng.
- Đổi mới bằng công nghệ.
- Tôn trọng giá trị dài hạn.

#### Component

- `CultureSection`
- `CultureCard`
- `CultureGallery`

---

### 5.5. Portfolio / Company Handbook Section

#### Mục tiêu

Tạo khu vực tải portfolio/sổ tay công ty.

#### Component

- `CompanyPortfolioSection`
- `DownloadPortfolioCTA`
- `PDFPreviewCard`

---

## 6. Services Page Plan

Trang Services cần trình bày dịch vụ rõ ràng, có lợi ích, giá trị, mức giá nếu có, và CTA đặt lịch.

### 6.1. Services Hero

Headline:

> **Investment Knowledge, Coaching & Financial Technology Solutions**

CTA:

- Book Consultation
- Explore Products

---

### 6.2. Service Categories

#### 1. Tư vấn đầu tư

Nội dung:

- Cá nhân hóa chiến lược theo từng khách hàng.
- Tối ưu hiệu suất đầu tư.
- Quản trị rủi ro.
- Đồng hành dài hạn.

CTA:

- Đặt lịch tư vấn.

#### 2. Huấn luyện đầu tư

Nội dung:

- Chương trình đào tạo phân tích thị trường.
- Lộ trình từ cơ bản đến nâng cao.
- Workshop, sự kiện, chương trình coaching.
- Cộng đồng học viên.

CTA:

- Xem chương trình huấn luyện.

#### 3. Công nghệ tài chính

Nội dung:

- Công cụ hỗ trợ phân tích.
- AI/bản tin tín hiệu.
- Dashboard dữ liệu.
- Hỗ trợ cá nhân và doanh nghiệp.

CTA:

- Xem giải pháp công nghệ.

#### Component

- `ServiceCategorySection`
- `ServiceCard`
- `BenefitList`
- `PricingPreview`
- `ServiceCTA`

---

### 6.3. Pricing Section

Nếu chưa có mức giá cụ thể, nên dùng 3 gói placeholder có thể chỉnh sau:

1. Basic
2. Pro
3. Enterprise / Partner

#### Component

- `PricingSection`
- `PricingCard`
- `FeatureComparisonTable`

---

### 6.4. Service Landing Pages

Mỗi dịch vụ/sản phẩm nên có landing page riêng:

- `/services/investment-consulting`
- `/services/investment-coaching`
- `/services/financial-technology`
- `/ecosystem/ebila`
- `/ecosystem/ebila-ai`

Mỗi landing page nên có:

- Hero.
- Vấn đề khách hàng gặp phải.
- Giải pháp VINMOC.
- Lợi ích.
- Quy trình hoạt động.
- Case study.
- FAQ.
- CTA booking.

---

## 7. Ecosystem Page Plan

### 7.1. Mục tiêu

Giới thiệu toàn bộ hệ sinh thái sản phẩm và thương hiệu của VINMOC.

### 7.2. Thành phần

- `EcosystemHero`
- `EcosystemMap`
- `ProductBrandCard`
- `EcosystemFlow`
- `UseCaseSection`
- `ProductCTASection`

### 7.3. Sản phẩm/thương hiệu

1. **ebila.net**
   - Nền tảng E-learning.
   - Khóa học đầu tư.
   - Video, bài học, lộ trình học.

2. **ebila.ai**
   - Bản tin tín hiệu.
   - Công nghệ AI hỗ trợ phân tích.
   - Cập nhật thị trường.

3. **Khóa học offline**
   - Workshop.
   - Coaching.
   - Event đào tạo.

4. **Dịch vụ tư vấn**
   - Đồng hành cá nhân hóa.
   - Tối ưu hiệu suất đầu tư.

---

## 8. Blog Page Plan

### 8.1. Blog Categories

- News
- Events
- Community
- Education
- Company Updates
- Charity
- Sports & Lifestyle
- Mountain Climbing
- Ebila AI Global

### 8.2. Các chủ đề bài viết ban đầu

- Ebila AI Thái Lan.
- Ebila AI Dubai.
- Chinh phục giải Ironman.
- Giải chạy Tiền Phong.
- Giải chạy Long Biên.
- Sự kiện Tối đa hóa lợi nhuận.
- Cashching Kids.
- Chương trình từ thiện.
- Fansipan.
- Nhìu Cồ San.
- Putaleng.

### 8.3. Blog Listing Components

- `BlogHero`
- `FeaturedArticle`
- `CategoryFilter`
- `SearchInput`
- `PostCardGrid`
- `Pagination`
- `NewsletterCTA`

### 8.4. Blog Detail Components

- `ArticleHero`
- `AuthorInfo`
- `TableOfContents`
- `ArticleContent`
- `ShareButtons`
- `RelatedArticles`
- `InternalLinkBlock`

### 8.5. Internal Linking

Mỗi bài blog cần link tới:

- Dịch vụ liên quan.
- Sản phẩm liên quan.
- Trang sự kiện.
- Trang liên hệ/booking.
- Bài viết cùng chủ đề.

---

## 9. Our Team Page Plan

### 9.1. Mục tiêu

Tạo niềm tin bằng đội ngũ lãnh đạo, chuyên gia, nhân sự chủ chốt.

### 9.2. Nội dung thành viên

Mỗi thành viên cần có:

- Ảnh chân dung.
- Họ tên.
- Chức danh.
- Vai trò.
- Kinh nghiệm.
- Thành tựu nổi bật.
- Social links.
- Link bài viết/video nếu có.

### 9.3. Components

- `TeamHero`
- `LeadershipGrid`
- `TeamMemberCard`
- `TeamMemberModal`
- `SocialProfileLinks`
- `JoinTeamCTA`

---

## 10. Contact Page Plan

### 10.1. Mục tiêu

Giúp người dùng liên hệ nhanh, chọn đúng kênh và gửi thông tin chính xác.

### 10.2. Thành phần

- `ContactHero`
- `ContactForm`
- `ContactChannelCards`
- `OfficeLocationMap`
- `BranchList`
- `BookingCTA`

### 10.3. Kênh liên hệ

- Kênh Việt Nam.
- Kênh quốc tế.
- Email.
- Hotline.
- Social.
- Địa điểm làm việc.
- Chi nhánh.

### 10.4. Form thu thập thông tin

Field:

- Họ tên.
- Email.
- Số điện thoại.
- Quốc gia/khu vực.
- Nhu cầu.
- Nội dung.
- Consent.

---

## 11. Career Page Plan

### 11.1. Mục tiêu

Thu hút ứng viên và truyền tải văn hóa làm việc.

### 11.2. Thành phần

- `CareerHero`
- `WorkingCultureSection`
- `BenefitsSection`
- `OpenPositionsSection`
- `JobCard`
- `JobDetailPage`
- `ApplicationForm`

### 11.3. Thông tin tuyển dụng

Mỗi vị trí cần có:

- Chức danh.
- Phòng ban.
- Hình thức làm việc.
- Địa điểm.
- Mức kinh nghiệm.
- Mô tả công việc.
- Yêu cầu.
- Quyền lợi.
- Hạn ứng tuyển.
- Form nộp CV.

---

## 12. Partnership Page Plan

### 12.1. Mục tiêu

Tạo kênh tiếp nhận hợp tác và affiliate.

### 12.2. Nội dung chính

- Affiliate.
- Quyền lợi đối tác.
- Cơ hội hợp tác.
- Quy trình hợp tác.
- Form đăng ký hợp tác.

### 12.3. Components

- `PartnershipHero`
- `AffiliateProgramSection`
- `PartnerBenefitsGrid`
- `PartnershipProcess`
- `PartnerForm`
- `PartnerFAQ`

### 12.4. Quy trình hợp tác

1. Gửi thông tin.
2. Đội ngũ VINMOC liên hệ.
3. Đánh giá cơ hội hợp tác.
4. Ký kết/thống nhất quyền lợi.
5. Triển khai và đo lường hiệu quả.

---

## 13. Admin / CMS Features Required

Theo outline, website cần có các tính năng quản trị sau:

### 13.1. Quản lý bài viết

- Tạo/sửa/xóa bài viết.
- Upload ảnh cover.
- Chọn category.
- SEO title, meta description.
- Slug tự động.
- Lưu draft/publish.
- Gắn bài viết liên quan.

### 13.2. Quản lý tuyển dụng

- Tạo/sửa/xóa vị trí tuyển dụng.
- Bật/tắt trạng thái đang tuyển.
- Nhận CV từ ứng viên.
- Lọc ứng viên theo vị trí.
- Email thông báo khi có ứng viên mới.

### 13.3. Quản lý sự kiện

- Tạo lịch sự kiện.
- Phân loại: đã diễn ra / sắp diễn ra.
- Form đăng ký tham dự.
- Hiển thị event trên Home và Blog.

### 13.4. Booking dịch vụ / meeting

- Form booking.
- Chọn dịch vụ quan tâm.
- Chọn ngày giờ.
- Gửi email xác nhận.
- Có thể tích hợp Google Calendar/Calendly sau.

### 13.5. Quản lý đối tác / hợp tác

- Nhận form affiliate.
- Nhận form partnership.
- Trạng thái xử lý: mới / đã liên hệ / đang trao đổi / hoàn tất.

---

## 14. Content Model / Data Structure

### 14.1. Blog Post

```ts
type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  author: string;
  publishedAt: string;
  status: "draft" | "published";
  relatedPosts: string[];
  seoTitle?: string;
  seoDescription?: string;
};
```

### 14.2. Team Member

```ts
type TeamMember = {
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
```

### 14.3. Job Position

```ts
type JobPosition = {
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
```

### 14.4. Service

```ts
type Service = {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  benefits: string[];
  pricing?: string;
  image?: string;
  ctaLabel: string;
  ctaHref: string;
};
```

### 14.5. Event

```ts
type Event = {
  id: string;
  title: string;
  slug: string;
  description: string;
  date: string;
  location: string;
  status: "upcoming" | "past";
  coverImage: string;
  registrationUrl?: string;
};
```

---

## 15. Design System Plan

### 15.1. Visual Direction

Phong cách đề xuất:

- Premium corporate.
- Finance technology.
- Dark luxury.
- Global/international.
- Tối giản nhưng mạnh về niềm tin.

### 15.2. Color Tokens

```css
:root {
  --color-black: #000000;
  --color-ink: #080808;
  --color-surface: #111111;
  --color-surface-soft: #181818;
  --color-white: #ffffff;
  --color-muted: #a3a3a3;
  --color-border: rgba(255, 255, 255, 0.12);

  --color-gold: #d4af37;
  --color-gold-soft: #f5d76e;
  --color-gold-dark: #8f6f18;

  --color-success: #22c55e;
  --color-error: #ef4444;
}
```

### 15.3. Typography

Gợi ý:

- Font chính: Inter hoặc SF Pro fallback.
- Heading: font weight 600–800.
- Body: 16–18px.
- Section headline: 40–72px desktop, 32–44px tablet, 28–36px mobile.
- Line-height body: 1.6–1.8.

### 15.4. Spacing

- Base grid: 8px.
- Section padding desktop: 96–140px.
- Section padding mobile: 56–72px.
- Container max-width: 1200–1440px.
- Card radius: 20–28px.
- Button radius: 999px hoặc 14–18px tùy style.

### 15.5. Motion

Nên dùng motion nhẹ:

- Fade up khi section vào viewport.
- Counter animation cho số liệu.
- Logo marquee cho đối tác.
- Sticky storytelling cho Why Choose Us.
- Smooth scroll nếu tối ưu tốt.
- Không lạm dụng 3D/WebGL trên mobile.

---

## 16. SEO Plan

### 16.1. Meta cho từng trang

Mỗi trang cần có:

- Title.
- Description.
- Open Graph image.
- Canonical URL.
- Structured data nếu phù hợp.

### 16.2. Keyword nhóm chính

- VINMOC Group
- đầu tư bền vững
- huấn luyện đầu tư
- tư vấn đầu tư
- công nghệ tài chính
- e-learning đầu tư
- Ebila AI
- financial technology Vietnam
- investment coaching

### 16.3. Structured Data

- Organization schema.
- Breadcrumb schema.
- Article schema.
- JobPosting schema cho Career.
- FAQ schema cho FAQ.

---

## 17. Performance & Accessibility Plan

### 17.1. Performance

- Dùng Next.js Image cho ảnh.
- Lazy load ảnh dưới fold.
- Dynamic import cho animation nặng.
- Không load 3D/WebGL trên mobile nếu không cần.
- Ưu tiên CSS animation nhẹ.
- Tối ưu font loading.
- Preload hero image.
- Giới hạn số lượng carousel/marquee chạy đồng thời.

### 17.2. Accessibility

- Contrast đạt WCAG AA.
- Button có focus ring.
- Form có label rõ ràng.
- Ảnh có alt text.
- Menu mobile dùng keyboard được.
- Accordion FAQ có aria attributes.
- Không chỉ dùng màu để truyền tải trạng thái.

---

## 18. Conversion Flow

### 18.1. Flow khách hàng

```txt
Home → Services/Ecosystem → Service Detail/Product Landing → Booking Form → Confirmation
```

### 18.2. Flow đối tác

```txt
Home → Partnership → Partner Benefits → Partnership Form → Confirmation
```

### 18.3. Flow ứng viên

```txt
Home/Career → Open Positions → Job Detail → Apply Form → Confirmation
```

### 18.4. Flow đọc tin tức

```txt
Home → Blog → Blog Detail → Related Services/Event/Booking CTA
```

---

## 19. Implementation Roadmap

### Phase 1 — Foundation

- Setup layout.
- Header/footer.
- Design tokens.
- Reusable buttons/cards/forms.
- SEO base config.
- Responsive container system.

### Phase 2 — Core Pages

- Home.
- About.
- Services.
- Contact.
- Career.
- Partnership.

### Phase 3 — Content System

- Blog listing.
- Blog detail.
- Event content.
- CMS/admin hoặc headless CMS integration.
- Search/filter/category.

### Phase 4 — Trust & Conversion

- Testimonials.
- Clients/partners.
- Certificates.
- FAQ.
- Booking flow.
- Career application flow.
- Partnership form flow.

### Phase 5 — Polish & Optimization

- Animation refinement.
- Lighthouse optimization.
- Accessibility audit.
- SEO schema.
- Image optimization.
- Multi-language VI/EN.


## 20. Acceptance Checklist

### Nội dung

- [ ] Home có đủ giới thiệu công ty, lĩnh vực, lý do chọn, hệ sinh thái, thành tựu, tin tức, khách hàng, đội ngũ, testimonial, FAQ, chứng chỉ.
- [ ] About có lịch sử, văn hóa, tầm nhìn, sứ mệnh, giá trị cốt lõi, portfolio.
- [ ] Services có dịch vụ, lợi ích, mức giá/CTA, khách hàng tiêu biểu.
- [ ] Blog có category, bài viết, event, liên kết nội bộ.
- [ ] Team có hồ sơ nhân sự và social links.
- [ ] Contact có form, địa điểm, kênh Việt Nam/quốc tế, chi nhánh.
- [ ] Career có vị trí tuyển dụng, môi trường làm việc, quyền lợi, form ứng tuyển.
- [ ] Partnership có affiliate, quyền lợi và form đăng ký.

### Kỹ thuật

- [ ] Responsive tốt từ 320px đến 1440px+.
- [ ] Form có validate.
- [ ] SEO metadata đầy đủ.
- [ ] Ảnh tối ưu.
- [ ] Lighthouse Performance tốt.
- [ ] Accessibility đạt mức cơ bản.
- [ ] Internal links hoạt động đúng.
- [ ] Không có broken links.
- [ ] Có trạng thái loading/error/success cho form.

### Thương hiệu

- [ ] Thể hiện rõ tri thức + công nghệ + đầu tư.
- [ ] Có cảm giác global/international.
- [ ] Có đủ trust signals: thành tựu, đối tác, chứng nhận, testimonial.
- [ ] CTA rõ ràng cho khách hàng, đối tác, ứng viên.

# Hướng dẫn & Danh sách Component ReactBits sử dụng trong VINMOC

Tài liệu này tổng hợp toàn bộ các component từ thư viện **ReactBits** hiện đang có trong dự án, tình trạng sử dụng của chúng (đang sử dụng ở đâu), và hướng dẫn cách tải/cài đặt thêm component mới từ ReactBits.

---

## 1. Hướng dẫn cách tải và cài đặt ReactBits

ReactBits (https://reactbits.dev) cung cấp các hiệu ứng giao diện React cao cấp và có 2 cách chính để tích hợp vào dự án:

### Cách 1: Cài đặt qua Command Line (shadcn/ui CLI) - Khuyên dùng
ReactBits hỗ trợ cài đặt tự động thông qua CLI của shadcn/ui. Bạn có thể cài đặt trực tiếp component vào dự án bằng cách mở terminal ở thư mục dự án và chạy lệnh:

*   **Dành cho các component bản Free/Starter:**
    ```bash
    npx shadcn@latest add @reactbits-starter/tên-component
    ```
*   **Dành cho các component bản Pro/Blocks:**
    ```bash
    npx shadcn@latest add @reactbits-pro/tên-component
    ```
*(Ví dụ: `npx shadcn@latest add @reactbits-starter/split-text`)*

> [!NOTE]
> Bạn có thể thêm hậu tố `-tw` (nếu dùng Tailwind CSS) hoặc `-css` (nếu dùng Vanilla CSS thông thường) vào sau tên component tùy thuộc vào cài đặt mong muốn của trang web.

### Cách 2: Sao chép thủ công (Manual)
Nếu gặp lỗi khi sử dụng CLI hoặc muốn tự tùy biến cấu trúc file:
1.  Truy cập trang tài liệu của component đó trên [ReactBits](https://reactbits.dev).
2.  Chọn tab **Manual** ở phần cài đặt của component.
3.  Sao chép toàn bộ mã nguồn React được cung cấp.
4.  Tạo một file mới tại thư mục mong muốn (ví dụ: `src/components/react-bits/.../TenComponent.tsx`) và dán mã nguồn vào.
5.  **Cài đặt các thư viện phụ thuộc:** Đọc phần hướng dẫn trên website để xem component có yêu cầu cài các thư viện bổ trợ như `framer-motion`, `gsap`, `canvas-confetti`, v.v. hay không để chạy lệnh cài đặt:
    ```bash
    npm install framer-motion gsap
    ```

---

## 2. Danh sách Component ReactBits ĐANG sử dụng

Các component được phân chia chi tiết theo nhóm thư mục chức năng dưới `src/components/react-bits/`:

### 2.1. Nhóm Backgrounds (Hình nền động)
Tất cả các hình nền động này được tích hợp thông qua một wrapper trung gian là [react-bits-background.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/sections/shared/react-bits-background.tsx) để tải động (dynamic import) và tối ưu hóa hiệu năng/motion.
*   [Aurora.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/backgrounds/Aurora.tsx)
*   [SoftAurora.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/backgrounds/SoftAurora.tsx)
*   [LightRays.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/backgrounds/LightRays.tsx)
*   [Particles.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/backgrounds/Particles.tsx)
*   [Threads.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/backgrounds/Threads.tsx)
*   [Orb.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/backgrounds/Orb.tsx)
*   [ColorBends.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/backgrounds/ColorBends.tsx)
*   [Iridescence.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/backgrounds/Iridescence.tsx)
*   [Beams.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/backgrounds/Beams.tsx)
*   [Silk.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/backgrounds/Silk.tsx)

### 2.2. Nhóm Cards (Thẻ hiển thị)
*   [ProfileCard.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/cards/ProfileCard.tsx)
    *   *Sử dụng tại:* Trang Team ([team/page.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/team/page.tsx)), Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx))
*   [MagicBento.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/cards/MagicBento.tsx)
    *   *Sử dụng tại:* Trang Services ([services/page.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/services/page.tsx)), Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx))
*   [TiltedCard.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/cards/TiltedCard.tsx)
    *   *Sử dụng tại:* Trang Services ([services/page.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/services/page.tsx)), Trang Team ([team/page.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/team/page.tsx)), Blog List ([blog-list.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/sections/shared/blog-list.tsx)), Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx))
*   [GlassSurface.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/cards/GlassSurface.tsx)
    *   *Sử dụng tại:* [glass-panel.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/sections/shared/glass-panel.tsx)
*   [BorderGlow.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/cards/BorderGlow.tsx)
    *   *Sử dụng tại:* Trang Services ([services/page.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/services/page.tsx)), Spotlight Panel ([spotlight-panel.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/sections/shared/spotlight-panel.tsx)), Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx))
*   [SpotlightCard.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/cards/SpotlightCard.tsx)
    *   *Sử dụng tại:* [spotlight-panel.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/sections/shared/spotlight-panel.tsx)

### 2.3. Nhóm Text (Chữ chuyển động)
*   [GradientText.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/text/GradientText.tsx)
    *   *Sử dụng tại:* Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx)), Page Hero ([page-hero.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/sections/shared/page-hero.tsx)), Section Heading ([section-heading.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/sections/shared/section-heading.tsx))
*   [SplitText.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/text/SplitText.tsx)
    *   *Sử dụng tại:* Trang Services ([services/page.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/services/page.tsx)), Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx)), Page Hero ([page-hero.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/sections/shared/page-hero.tsx))
*   [AnimatedContent.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/text/AnimatedContent.tsx)
    *   *Sử dụng tại:* Reveal Wrapper ([reveal-wrapper.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/sections/shared/reveal-wrapper.tsx)), Animated Section ([animated-section.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/sections/shared/animated-section.tsx))
*   [BlurText.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/text/BlurText.tsx)
    *   *Sử dụng tại:* Trang Services ([services/page.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/services/page.tsx)), Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx)), Section Heading ([section-heading.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/sections/shared/section-heading.tsx))
*   [ScrollReveal.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/text/ScrollReveal.tsx)
    *   *Sử dụng tại:* Trang About ([about-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/about/about-client.tsx)), Trang Career ([career/page.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/career/page.tsx)), Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx))
*   [CountUp.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/text/CountUp.tsx)
    *   *Sử dụng tại:* Thẻ số đếm ([count-up-card.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/sections/shared/count-up-card.tsx))

### 2.4. Nhóm Interaction (Tương tác)
*   [GlareHover.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/interaction/GlareHover.tsx)
    *   *Sử dụng tại:* Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx))

### 2.5. Nhóm Media & Galleries (Hình ảnh & Slider)
*   [Masonry.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/media/Masonry.tsx)
    *   *Sử dụng tại:* Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx)), Blog List ([blog-list.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/sections/shared/blog-list.tsx))
*   [DomeGallery.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/media/DomeGallery.tsx)
    *   *Sử dụng tại:* Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx))
*   [Stack.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/media/Stack.tsx)
    *   *Sử dụng tại:* Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx)), Ecosystem ([ecosystem-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/ecosystem/ecosystem-client.tsx))
*   [CircularGallery.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/media/CircularGallery.tsx)
    *   *Sử dụng tại:* Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx)), Ecosystem ([ecosystem-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/ecosystem/ecosystem-client.tsx))
*   [Carousel.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/media/Carousel.tsx)
    *   *Sử dụng tại:* Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx))

### 2.6. Nhóm Navigation (Thanh điều hướng)
*   [LogoLoop.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/navigation/LogoLoop.tsx)
    *   *Sử dụng tại:* Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx))
*   [FlowingMenu.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/navigation/FlowingMenu.tsx)
    *   *Sử dụng tại:* Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx)), Ecosystem ([ecosystem-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/ecosystem/ecosystem-client.tsx)), Site Footer ([site-footer.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/layout/site-footer.tsx))

### 2.7. Nhóm Storytelling (Dẫn chuyện / Dòng thời gian)
*   [ScrollStack.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/storytelling/ScrollStack.tsx)
    *   *Sử dụng tại:* Trang About ([about-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/about/about-client.tsx))
*   [PixelTransition.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/storytelling/PixelTransition.tsx)
    *   *Sử dụng tại:* Trang Chi tiết Blog ([page.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/blog/%5Bslug%5D/page.tsx)), Linked Image Transition ([linked-image-transition.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/sections/shared/linked-image-transition.tsx)), Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx))
*   [ImageTrail.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/storytelling/ImageTrail.tsx)
    *   *Sử dụng tại:* Trang Chi tiết Blog ([page.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/blog/%5Bslug%5D/page.tsx)), Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx))
*   [MagnetLines.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/storytelling/MagnetLines.tsx)
    *   *Sử dụng tại:* Trang Home ([home-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/home-client.tsx)), Ecosystem ([ecosystem-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/ecosystem/ecosystem-client.tsx))
*   [Stepper.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/storytelling/Stepper.tsx)
    *   *Sử dụng tại:* Trang About ([about-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/about/about-client.tsx)), Trang Career ([career/page.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/career/page.tsx))
*   [MagicRings.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/storytelling/MagicRings.tsx)
    *   *Sử dụng tại:* Ecosystem ([ecosystem-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/ecosystem/ecosystem-client.tsx))
*   [OrbitImages.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/storytelling/OrbitImages.tsx)
    *   *Sử dụng tại:* Ecosystem ([ecosystem-client.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/app/ecosystem/ecosystem-client.tsx))

---

## 3. Các component ReactBits đặt trực tiếp tại thư mục `src/components/`

Các file này cũng thuộc dạng hiệu ứng sao chép từ ReactBits nhưng được tổ chức ngoài thư mục con để tiện truy xuất:
*   [GooeyNav.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/GooeyNav.tsx)
    *   *Sử dụng tại:* Thanh Header điều hướng chính ([site-header.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/layout/site-header.tsx))
*   [DotField.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/DotField.tsx)
    *   *Sử dụng tại:* Nền background động ([react-bits-background.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/sections/shared/react-bits-background.tsx))
*   [ShapeGrid.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/ShapeGrid.tsx)
    *   *Sử dụng tại:* Nền background động ([react-bits-background.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/sections/shared/react-bits-background.tsx))
*   [DarkVeil.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/DarkVeil.tsx)
    *   *Sử dụng tại:* Nền background động ([react-bits-background.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/sections/shared/react-bits-background.tsx))
*   [GridMotion.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/GridMotion.tsx)
    *   *Sử dụng tại:* Nền background động ([react-bits-background.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/sections/shared/react-bits-background.tsx))

---

## 4. Các ReactBits component hiện tại CHƯA sử dụng (Unused)

Dưới đây là các component đã có mã nguồn trong thư mục dự án nhưng chưa được import hoặc gọi hiển thị:
*   [PillNav.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/navigation/PillNav.tsx)
*   [CardNav.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/navigation/CardNav.tsx)
*   [InfiniteMenu.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/navigation/InfiniteMenu.tsx)
*   [StaggeredMenu.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/navigation/StaggeredMenu.tsx)
*   [GradualBlur.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/storytelling/GradualBlur.tsx)
*   [FadeContent.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/text/FadeContent.tsx)
*   [Magnet.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/interaction/Magnet.tsx) *(Mặc dù có file định nghĩa hiệu ứng lực hút vật lý nhưng hiện tại các trang chỉ đang sử dụng chức năng magnet tích hợp trực tiếp trong các component khác chứ không import component này)*
*   [StarBorder.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/interaction/StarBorder.tsx)
*   [ElectricBorder.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/react-bits/interaction/ElectricBorder.tsx)
*   [BubbleMenu.tsx](file:///Users/macbook/Projects/VINMOC/vinmoc_web/website-vinmoc/src/components/BubbleMenu.tsx)

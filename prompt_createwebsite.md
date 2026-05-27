# Prompt Code Chi Tiết: Website Giới Thiệu Công Ty với HeroUI + Neumorphism

---

## 🎨 DESIGN SYSTEM

### Màu Sắc (Color Palette)
```
Background chính:    #E8EDF2  (xám trắng mềm - nền Neumorphism)
Background card:     #E8EDF2  (đồng nhất với nền)
Shadow sáng:         #FFFFFF  (bóng highlight trên-trái)
Shadow tối:          #C8D0D8  (bóng đổ dưới-phải)
Primary:             #6C63FF  (tím violet)
Primary light:       #A89CFF
Accent:              #00C9A7  (xanh mint)
Text heading:        #2D3748
Text body:           #4A5568
Text muted:          #718096
Text on primary:     #FFFFFF
Border subtle:       rgba(255,255,255,0.6)
```

### Typography
```
Font chính:   'Inter' (Google Fonts) - cho body, UI
Font heading: 'Plus Jakarta Sans' (Google Fonts) - cho tiêu đề
Font mono:    'JetBrains Mono' - cho code/số liệu

Heading H1:  font-size: 56px / font-weight: 800 / line-height: 1.1
Heading H2:  font-size: 40px / font-weight: 700 / line-height: 1.2
Heading H3:  font-size: 28px / font-weight: 600 / line-height: 1.3
Body large:  font-size: 18px / font-weight: 400 / line-height: 1.7
Body:        font-size: 16px / font-weight: 400 / line-height: 1.6
Small:       font-size: 14px / font-weight: 400
Caption:     font-size: 12px / font-weight: 500 / letter-spacing: 0.05em
```

---

## 🧩 NEUMORPHISM CSS CORE

```css
/* === BASE BACKGROUND === */
body, .neu-bg {
  background: #E8EDF2;
}

/* === RAISED (nổi lên - phần tử mặc định) === */
.neu-raised {
  background: #E8EDF2;
  border-radius: 20px;
  box-shadow:
    8px 8px 16px #C8D0D8,
   -8px -8px 16px #FFFFFF;
}

/* === PRESSED (lõm xuống - active/input) === */
.neu-pressed {
  background: #E8EDF2;
  border-radius: 20px;
  box-shadow:
    inset 6px 6px 12px #C8D0D8,
    inset -6px -6px 12px #FFFFFF;
}

/* === FLAT (phẳng nhẹ - hover state) === */
.neu-flat {
  background: #E8EDF2;
  border-radius: 20px;
  box-shadow:
    4px 4px 8px #C8D0D8,
   -4px -4px 8px #FFFFFF;
}

/* === BUTTON RAISED === */
.neu-btn {
  background: linear-gradient(145deg, #EEF1F5, #D8DDE3);
  border-radius: 50px;
  box-shadow:
    5px 5px 10px #C8D0D8,
   -5px -5px 10px #FFFFFF;
  border: none;
  transition: all 0.2s ease;
}
.neu-btn:hover {
  box-shadow:
    3px 3px 6px #C8D0D8,
   -3px -3px 6px #FFFFFF;
}
.neu-btn:active {
  box-shadow:
    inset 3px 3px 6px #C8D0D8,
    inset -3px -3px 6px #FFFFFF;
}

/* === PRIMARY BUTTON (gradient + shadow màu) === */
.neu-btn-primary {
  background: linear-gradient(135deg, #6C63FF, #A89CFF);
  border-radius: 50px;
  box-shadow:
    5px 5px 15px rgba(108, 99, 255, 0.4),
   -3px -3px 10px #FFFFFF;
  color: white;
  transition: all 0.3s ease;
}
.neu-btn-primary:hover {
  box-shadow:
    8px 8px 20px rgba(108, 99, 255, 0.5),
   -3px -3px 10px #FFFFFF;
  transform: translateY(-2px);
}

/* === CARD LỚN === */
.neu-card {
  background: #E8EDF2;
  border-radius: 24px;
  padding: 32px;
  box-shadow:
    12px 12px 24px #C8D0D8,
   -12px -12px 24px #FFFFFF;
}

/* === ICON CONTAINER tròn === */
.neu-icon-circle {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #E8EDF2;
  box-shadow:
    6px 6px 12px #C8D0D8,
   -6px -6px 12px #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* === INPUT FIELD === */
.neu-input {
  background: #E8EDF2;
  border-radius: 14px;
  border: none;
  box-shadow:
    inset 4px 4px 8px #C8D0D8,
    inset -4px -4px 8px #FFFFFF;
  padding: 14px 20px;
  font-size: 16px;
  color: #2D3748;
  outline: none;
  transition: box-shadow 0.2s;
}
.neu-input:focus {
  box-shadow:
    inset 4px 4px 8px #C8D0D8,
    inset -4px -4px 8px #FFFFFF,
    0 0 0 3px rgba(108,99,255,0.2);
}

/* === NAVBAR === */
.neu-navbar {
  background: rgba(232, 237, 242, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow:
    0 4px 16px #C8D0D8,
    0 -2px 8px #FFFFFF;
  border-bottom: 1px solid rgba(255,255,255,0.5);
}

/* === PROGRESS / SKILL BAR === */
.neu-progress-track {
  background: #E8EDF2;
  border-radius: 50px;
  box-shadow:
    inset 3px 3px 6px #C8D0D8,
    inset -3px -3px 6px #FFFFFF;
}
.neu-progress-fill {
  background: linear-gradient(90deg, #6C63FF, #00C9A7);
  border-radius: 50px;
  box-shadow: 2px 2px 6px rgba(108,99,255,0.4);
}

/* === BADGE / TAG === */
.neu-badge {
  background: #E8EDF2;
  border-radius: 50px;
  padding: 6px 16px;
  font-size: 12px;
  font-weight: 600;
  box-shadow:
    3px 3px 6px #C8D0D8,
   -3px -3px 6px #FFFFFF;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

/* === DIVIDER === */
.neu-divider {
  height: 2px;
  background: linear-gradient(90deg,
    transparent,
    #C8D0D8 20%,
    #FFFFFF 50%,
    #C8D0D8 80%,
    transparent
  );
  border: none;
}

/* === SCROLL REVEAL ANIMATION === */
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* === FLOATING ANIMATION === */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
}
.float-anim {
  animation: float 4s ease-in-out infinite;
}

/* === GLOW PULSE (cho các icon accent) === */
@keyframes glowPulse {
  0%, 100% { box-shadow: 0 0 20px rgba(108,99,255,0.3); }
  50%       { box-shadow: 0 0 40px rgba(108,99,255,0.6); }
}
.glow-pulse {
  animation: glowPulse 2.5s ease-in-out infinite;
}
```

---

## 📐 PROMPT ĐẦY ĐỦ GỬI CHO AI

```
Bạn là senior frontend developer. Hãy tạo một website giới thiệu công ty 
hoàn chỉnh bằng React + TypeScript, sử dụng HeroUI (https://heroui.com) 
cho TẤT CẢ các component UI. Design theme: Neumorphism / Soft UI trên 
nền light trắng xám.

═══════════════════════════════════════════════
TECH STACK
═══════════════════════════════════════════════
- React 18 + TypeScript
- HeroUI (@heroui/react) - ALL components từ thư viện này
- Tailwind CSS (dùng kèm HeroUI)
- Framer Motion (animation scroll reveal, hover)
- React Icons (ri - Remix Icons)
- Google Fonts: 'Plus Jakarta Sans', 'Inter', 'JetBrains Mono'

═══════════════════════════════════════════════
THIẾT LẬP HEROUI
═══════════════════════════════════════════════
File tailwind.config.js:
  - content: bao gồm "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}"
  - plugins: [heroui()] với theme mở rộng:
    colors:
      primary: { DEFAULT: "#6C63FF", light: "#A89CFF", dark: "#4B44CC" }
      secondary: { DEFAULT: "#00C9A7" }
      background: { DEFAULT: "#E8EDF2" }
    borderRadius: { neu: "20px", "neu-sm": "14px", "neu-lg": "28px" }

═══════════════════════════════════════════════
CSS GLOBAL (index.css)
═══════════════════════════════════════════════
[DÁN TOÀN BỘ PHẦN "NEUMORPHISM CSS CORE" Ở TRÊN VÀO ĐÂY]

Thêm:
:root {
  --shadow-dark: #C8D0D8;
  --shadow-light: #FFFFFF;
  --bg-base: #E8EDF2;
  --primary: #6C63FF;
  --accent: #00C9A7;
}

* { font-family: 'Inter', sans-serif; }
h1, h2, h3, h4 { font-family: 'Plus Jakarta Sans', sans-serif; }

═══════════════════════════════════════════════
CẤU TRÚC FILE
═══════════════════════════════════════════════
src/
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Services.tsx
│   ├── Stats.tsx
│   ├── Team.tsx
│   ├── Testimonials.tsx
│   ├── Portfolio.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── hooks/
│   └── useScrollReveal.ts
├── App.tsx
└── main.tsx

═══════════════════════════════════════════════
CUSTOM HOOK: useScrollReveal.ts
═══════════════════════════════════════════════
Tạo hook dùng IntersectionObserver:
- Theo dõi elements có class "reveal"
- Khi element vào viewport: thêm class "visible"
- threshold: 0.15
- rootMargin: "0px 0px -50px 0px"

═══════════════════════════════════════════════
SECTION 1: NAVBAR (components/Navbar.tsx)
═══════════════════════════════════════════════
HeroUI components: Navbar, NavbarBrand, NavbarContent, 
NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem,
Button, Link

Styling:
- className="neu-navbar" + position="sticky" + isBlurred={false}
- height: 72px
- Logo: text "NEXUS" font Plus Jakarta Sans 700 28px
  + gradient text (from-[#6C63FF] to-[#00C9A7])
  + dot accent hình tròn 8px màu #6C63FF (neu-icon-circle nhỏ)
- Nav items: Home, About, Services, Portfolio, Team, Contact
  - font Inter 500 15px color #4A5568
  - hover: color #6C63FF + underline gradient từ #6C63FF sang #00C9A7
  - active: neu-pressed padding 8px 16px border-radius 50px
- CTA Button phải: HeroUI <Button> 
  - className="neu-btn-primary" 
  - size="md" radius="full"
  - text "Get Started →"
- Mobile: HeroUI NavbarMenu với className="neu-bg pt-4"
  + mỗi item: NavbarMenuItem với neu-flat padding

═══════════════════════════════════════════════
SECTION 2: HERO (components/Hero.tsx)
═══════════════════════════════════════════════
HeroUI components: Button, Chip, Avatar, AvatarGroup

Layout: 2 cột (60/40) trên desktop, stack trên mobile
Padding: pt-32 pb-24 px-8 max-w-7xl mx-auto

Cột trái:
- Chip (HeroUI): 
  className="neu-badge text-[#6C63FF]"
  text "🚀 Trusted by 500+ Companies"
  size="sm" variant="flat"
  
- H1 (56px Plus Jakarta Sans 800):
  Line 1: "We Build" color #2D3748
  Line 2: "Digital" + gradient span "Experiences" 
  (background: linear-gradient(135deg, #6C63FF, #00C9A7)
   -webkit-background-clip: text; -webkit-text-fill-color: transparent)
  
- Paragraph (18px Inter 400 #718096 max-w-lg leading-7):
  "Transforming ideas into powerful digital solutions 
  that drive growth and inspire innovation."
  
- Social proof row:
  HeroUI AvatarGroup (isBordered max={4} size="md")
  + text "500+ clients trust us" (14px #4A5568)
  avatars dùng màu ngẫu nhiên từ HeroUI color list
  
- Button group (gap-4 flex flex-wrap mt-8):
  Button 1: className="neu-btn-primary" size="lg" radius="full"
    "Start Your Project" + endContent={<RiArrowRightLine/>}
  Button 2: className="neu-btn" size="lg" radius="full" 
    color text #4A5568 "Watch Demo" + startContent={<RiPlayCircleLine/>}
    (icon gradient #6C63FF)

Cột phải (relative):
- Container chính: className="neu-raised" w-full aspect-square max-w-md
  border-radius: 40px padding: 32px
  
- Bên trong: MockUI dashboard với:
  - Mini stats row (3 ô): mỗi ô className="neu-pressed" p-3 rounded-2xl
    hiển thị icon + số (dùng JetBrains Mono) + label
    Ô 1: "↑ 94%" Projects Done   (icon RiBarChartLine màu #6C63FF)
    Ô 2: "★ 4.9" Rating          (icon RiStarLine màu #00C9A7)
    Ô 3: "12y" Experience        (icon RiAwardLine màu #FF6B6B)
    
  - Progress bars (3 skill):
    Label + % (JetBrains Mono 13px)
    className="neu-progress-track" h-2.5
    fill className="neu-progress-fill" animated width
    "React Development" 95%
    "UI/UX Design" 88%
    "Cloud Solutions" 92%
    
  - Bottom card: className="neu-flat" flex items-center gap-3 p-3 rounded-2xl
    Avatar (HeroUI size="md" isBordered color="primary")
    "New project started" (14px #2D3748 600)
    "Just now" (12px #718096)
    Chip "Live" (size="sm" color="success" variant="dot")

- Floating decorative elements (position absolute):
  Element 1: top-[-20px] right-[-20px]
    className="neu-raised glow-pulse float-anim"
    w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6C63FF]/10 to-[#00C9A7]/10
    icon RiCodeSSlashLine size=28 color #6C63FF
    
  Element 2: bottom-[-20px] left-[-20px]
    tương tự với RiPaletteLine color #00C9A7

═══════════════════════════════════════════════
SECTION 3: STATS TICKER (components/Stats.tsx)
═══════════════════════════════════════════════
HeroUI components: Card, CardBody, Divider

Layout: 4 cột grid, className="neu-raised" p-10 mx-8 rounded-[32px]
relative overflow-hidden

Background decoration: 
  2-3 circles tuyệt đối mờ (opacity-5) gradient primary
  size: 200-400px blur-3xl

Stats data (array of 4):
[
  { value: "500+", label: "Happy Clients", icon: RiUserSmileLine, color: "#6C63FF" },
  { value: "1200+", label: "Projects Done", icon: RiCheckboxCircleLine, color: "#00C9A7" },
  { value: "12+", label: "Years Experience", icon: RiAwardLine, color: "#FF6B6B" },
  { value: "98%", label: "Satisfaction Rate", icon: RiStarLine, color: "#FFB800" }
]

Mỗi stat item:
- Icon: className="neu-icon-circle glow-pulse" (màu tương ứng)
- Value: JetBrains Mono 48px 700 gradient text (primary sang accent)
  Dùng useEffect + setInterval để count-up animation từ 0
- Label: Inter 14px 500 #718096 uppercase letter-spacing 0.08em
- HeroUI Divider vertical giữa các item (height 60px) hiện trên md+

═══════════════════════════════════════════════
SECTION 4: ABOUT (components/About.tsx)
═══════════════════════════════════════════════
HeroUI components: Card, CardBody, CardHeader, 
Chip, Progress, Image, Tabs, Tab

Layout: 2 cột (55/45), gap-16, py-24

Cột trái (hình ảnh):
- Container relative:
  - Ảnh chính: HeroUI <Image> 
    className="neu-raised" style object-cover
    width=100% aspect-ratio 4/5 rounded-[28px]
    src: placeholder gradient (dùng CSS gradient làm background thay ảnh)
    fallback: div gradient linear from #6C63FF/20 to #00C9A7/20
    
  - Float card trên-phải (absolute top-6 right-[-24px]):
    className="neu-raised" p-4 w-40
    "🏆 Award Winning" (12px #6C63FF 600 uppercase)
    "#1 Digital Agency" (16px #2D3748 700)
    Chip "2024" size="sm" className="neu-badge"
    
  - Float card dưới-trái (absolute bottom-6 left-[-24px]):
    className="neu-raised" p-4 w-44
    Row: 3 Avatar (team photos placeholder, HeroUI AvatarGroup)
    "+12 Team Members" (13px #4A5568)

Cột phải:
- Chip "ABOUT US" (neu-badge màu primary)
- H2 (40px Plus Jakarta Sans 700 #2D3748):
  "We Are Your" + break + gradient "Creative Partner"
  
- Paragraph 18px #718096 leading-7

- HeroUI Tabs (className style neu-pressed padding 6px rounded-2xl):
  variant="light" color="primary" classNames:
    tabList: "gap-2 p-1.5 neu-pressed rounded-2xl"
    cursor: "neu-flat rounded-xl"
    tab: "font-medium"
  
  Tab 1 "Our Mission": text nội dung + icon
  Tab 2 "Our Vision": text nội dung + icon  
  Tab 3 "Our Values": list 4 values với icons

- 3 key features (grid 3 cols):
  Mỗi ô: className="neu-flat" p-4 rounded-2xl text-center
  icon (neu-icon-circle nhỏ w-10 h-10) + label 13px #4A5568

═══════════════════════════════════════════════
SECTION 5: SERVICES (components/Services.tsx)
═══════════════════════════════════════════════
HeroUI components: Card, CardBody, CardHeader, 
CardFooter, Button, Chip, Divider

6 service cards trong grid 3x2 (md), 2x3 (sm), 1x6 (xs)

Services data:
[
  { icon: RiCodeSSlashLine, title: "Web Development", 
    desc: "...", color: "#6C63FF", tags: ["React","Node","TypeScript"] },
  { icon: RiSmartphoneLine, title: "Mobile Apps",
    desc: "...", color: "#00C9A7", tags: ["iOS","Android","Flutter"] },
  { icon: RiPaletteLine, title: "UI/UX Design",
    desc: "...", color: "#FF6B6B", tags: ["Figma","Prototyping","Research"] },
  { icon: RiCloudLine, title: "Cloud Solutions",
    desc: "...", color: "#FFB800", tags: ["AWS","DevOps","Docker"] },
  { icon: RiBarChartLine, title: "Digital Marketing",
    desc: "...", color: "#8B5CF6", tags: ["SEO","Social","Analytics"] },
  { icon: RiShieldCheckLine, title: "Cybersecurity",
    desc: "...", color: "#EC4899", tags: ["Audit","Pentest","Compliance"] }
]

Mỗi Card:
- HeroUI Card:
  className="neu-raised group cursor-pointer reveal"
  style={{ transition: "all 0.3s ease" }}
  onMouseEnter: đổi box-shadow sang neu-flat
  isHoverable isPressable
  
- CardHeader:
  - Icon container: 
    className="neu-icon-circle"
    style={{ background: `${color}15` }} (màu tương ứng opacity 8%)
    icon: size=28px màu {color}
  - Chip nhỏ absolute top-4 right-4:
    className="neu-badge" variant="flat"
    style={{ color: color }} text "Popular" / "New" / etc.

- CardBody:
  - Title: Plus Jakarta Sans 20px 600 #2D3748
  - Desc: Inter 15px #718096 leading-6
  - Tags: flex flex-wrap gap-2 mt-3
    Mỗi tag: HeroUI Chip 
    className="neu-pressed" size="sm"
    style={{ color: color }}

- CardFooter:
  HeroUI Divider className="neu-divider mb-3"
  Button variant="light" size="sm" 
  className="text-[{color}] font-medium"
  endContent={<RiArrowRightLine/>}
  text "Learn More"

Hover state toàn card:
  group-hover: transform translateY(-6px)
  group-hover box-shadow: 16px 16px 32px #C8D0D8, -8px -8px 16px #FFFFFF

═══════════════════════════════════════════════
SECTION 6: PORTFOLIO (components/Portfolio.tsx)
═══════════════════════════════════════════════
HeroUI components: Card, CardBody, CardFooter,
Image, Chip, Button, ButtonGroup

Filter tabs + masonry/grid layout

Filter buttons (ButtonGroup HeroUI):
className="neu-raised p-1.5 rounded-full flex gap-1"
Buttons: "All", "Web", "Mobile", "Design", "Marketing"
Active: className="neu-btn-primary text-white"
Inactive: className="neu-btn text-[#4A5568]"

6 project items grid 3x2:
Mỗi project Card:
- className="neu-raised overflow-hidden reveal group"
- Ảnh: div gradient (placeholder) h-48 relative overflow-hidden
  + overlay gradient khi hover (from-transparent to-black/70)
  + Hover overlay: flex gap-2 buttons (preview, github)
    dùng framer-motion animate opacity 0→1
  
- CardBody:
  Category Chip: neu-badge size sm
  Title: 18px 600 #2D3748
  Desc: 14px #718096
  
- CardFooter:
  Tags + "View Case Study" Button variant="light"

═══════════════════════════════════════════════
SECTION 7: TEAM (components/Team.tsx)
═══════════════════════════════════════════════
HeroUI components: Card, CardBody, CardFooter,
Avatar, Chip, Button, Tooltip

4 team cards grid 2x2 (md), 1x4 (sm)

Team data:
[
  { name: "Alex Johnson", role: "CEO & Founder", 
    skills: ["Strategy","Leadership"], color: "#6C63FF" },
  { name: "Sarah Chen", role: "Lead Designer",
    skills: ["UI/UX","Figma"], color: "#00C9A7" },
  { name: "Mike Davis", role: "Tech Lead",
    skills: ["React","Node.js"], color: "#FF6B6B" },
  { name: "Emma Wilson", role: "Marketing Dir.",
    skills: ["SEO","Growth"], color: "#FFB800" }
]

Mỗi Card:
- className="neu-raised text-center reveal"
- Top decoration: div gradient arc (semicircle) màu ${color}/10

- Avatar (HeroUI):
  size="xl" (96px) isBordered
  style: border-color màu ${color}
  className="neu-raised mx-auto ring-4"
  Wrapper div: className="neu-icon-circle" 
    (size w-28 h-28 custom)
  
- Name: Plus Jakarta Sans 20px 700 #2D3748
- Role: Inter 14px 500 color ${color}
- Divider: neu-divider w-16 mx-auto

- Skills: flex justify-center gap-2
  HeroUI Chip size="sm" className="neu-pressed"
  style color của role

- Social links (CardFooter):
  3 HeroUI Button isIconOnly variant="light" radius="full"
  className="neu-flat w-9 h-9"
  icons: RiLinkedinLine, RiTwitterLine, RiGithubLine
  HeroUI Tooltip content="LinkedIn" placement="bottom"

═══════════════════════════════════════════════
SECTION 8: TESTIMONIALS (components/Testimonials.tsx)
═══════════════════════════════════════════════
HeroUI components: Card, CardBody, Avatar, 
Chip, Button (prev/next)

Slider với 3 testimonials hiển thị, auto-play 5s

Background section: gradient radial 
  from rgba(108,99,255,0.05) to transparent

Testimonial Card:
- className="neu-raised reveal" p-8
- Quote icon (RiDoubleQuotesL) size=48 color rgba(108,99,255,0.15)
  position absolute top-6 right-6
- Stars: 5x RiStarFill màu #FFB800 size=18
- Quote text: Inter 17px #4A5568 italic leading-7
- Divider + author row:
  Avatar (HeroUI isBordered color="primary")
  Name: 16px 700 #2D3748
  Company: 13px #718096
  Chip rating "5.0 ★" neu-badge màu primary

Navigation:
- 2 HeroUI Button isIconOnly radius="full"
  className="neu-raised w-12 h-12"
  prev: RiArrowLeftLine, next: RiArrowRightLine
  
- Dots indicator:
  Active: className="neu-pressed" w-8 h-3 rounded-full bg-primary
  Inactive: className="neu-raised" w-3 h-3 rounded-full

═══════════════════════════════════════════════
SECTION 9: CONTACT (components/Contact.tsx)
═══════════════════════════════════════════════
HeroUI components: Card, CardBody, Input, Textarea,
Button, Select, SelectItem, Checkbox, RadioGroup, Radio

Layout: 2 cột (40/60)

Cột trái - Info:
- H2 gradient
- 4 contact info items:
  Mỗi item: className="neu-flat" p-4 rounded-2xl flex gap-4
  Icon: className="neu-icon-circle" (w-12 h-12)
  Label: 12px uppercase #718096
  Value: 16px 600 #2D3748
  
- Social media icons row:
  4 Button isIconOnly className="neu-raised w-12 h-12"

Cột phải - Form:
className="neu-raised" p-8 rounded-[28px]

HeroUI Input fields (tất cả):
  classNames:
    base: "mb-4"
    label: "text-[#718096] font-medium text-sm"
    input: "neu-input text-[#2D3748]"
    inputWrapper: "neu-pressed shadow-none border-none 
      bg-[#E8EDF2] rounded-2xl h-14"
    
- Name Input: startContent={RiUserLine màu #6C63FF}
- Email Input: startContent={RiMailLine màu #6C63FF}
  type="email"
- HeroUI Select "Service":
  classNames tương tự Input
  6 options từ services
- HeroUI Textarea "Message":
  minRows={4}
  classNames inputWrapper: "neu-pressed ... min-h-32"
  
- HeroUI Checkbox:
  "I agree to the Privacy Policy"
  className="neu-flat p-3 rounded-xl"
  color="primary"

- Submit Button:
  className="neu-btn-primary w-full" size="lg" radius="full"
  text "Send Message →"
  startContent: loading spinner khi submitting
  Dùng useState loading 2s simulate

═══════════════════════════════════════════════
SECTION 10: FOOTER (components/Footer.tsx)
═══════════════════════════════════════════════
HeroUI components: Link, Divider, Input, Button, Chip

Background: className="neu-bg" 
  + top border: neu-divider
  + decoration circles mờ

Layout: 4 cột grid

Col 1 - Brand:
  Logo (lặp lại Navbar logo style)
  Tagline 14px #718096
  Social 4 icons (neu-flat buttons)
  
Col 2 - Quick Links:
  H4 "Company" Plus Jakarta Sans 16px 600 #2D3748
  Links: HeroUI Link 14px #718096 hover:text-primary
  Mỗi link: flex items-center gap-2 + RiArrowRightSLine icon

Col 3 - Services:
  Tương tự Col 2

Col 4 - Newsletter:
  H4 "Stay Updated"
  Desc 14px #718096
  Email Input inline + Button:
    Container: className="neu-pressed" p-2 rounded-2xl flex gap-2
    Input: variant="borderless" placeholder="Your email"
    Button: className="neu-btn-primary" size="sm" radius="full" "Subscribe"

Bottom bar:
  Divider neu-divider
  Flex between:
    Copyright text 13px #718096
    "Made with ♥ using HeroUI" + 3 Chips (tech tags) neu-badge

═══════════════════════════════════════════════
APP.TSX
═══════════════════════════════════════════════
import { HeroUIProvider } from "@heroui/react"
import useScrollReveal hook (chạy 1 lần)

Cấu trúc:
<HeroUIProvider>
  <div className="min-h-screen" style={{ background: "#E8EDF2" }}>
    <Navbar />
    <main>
      <Hero />
      <Stats />
      <About />
      <Services />
      <Portfolio />
      <Team />
      <Testimonials />
      <Contact />
    </main>
    <Footer />
    {/* Back to top button */}
    {scrollY > 400 && (
      <button 
        className="neu-btn-primary fixed bottom-8 right-8 w-12 h-12 
        rounded-full z-50 flex items-center justify-center glow-pulse"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <RiArrowUpLine color="white" size={20}/>
      </button>
    )}
  </div>
</HeroUIProvider>

═══════════════════════════════════════════════
RESPONSIVE BREAKPOINTS
═══════════════════════════════════════════════
- xs: < 640px  → stack tất cả, padding 16px, font scale down 15%
- sm: 640-768  → 2 col cho cards, padding 24px
- md: 768-1024 → layout đầy đủ thu nhỏ
- lg: > 1024   → full layout như thiết kế

═══════════════════════════════════════════════
PERFORMANCE
═══════════════════════════════════════════════
- Lazy load tất cả sections với React.lazy + Suspense
- Skeleton loading: dùng HeroUI Skeleton component 
  với className="neu-raised" cho các cards
- useMemo cho data arrays
- Debounce scroll handler

═══════════════════════════════════════════════
ACCESSIBILITY
═══════════════════════════════════════════════
- Tất cả interactive elements có aria-label
- Focus ring: 
  *:focus-visible { 
    outline: 2px solid #6C63FF; 
    outline-offset: 4px; 
    border-radius: 8px; 
  }
- Reduced motion:
  @media (prefers-reduced-motion: reduce) {
    .float-anim, .glow-pulse, .reveal { 
      animation: none !important;
      transition: none !important;
      opacity: 1 !important;
      transform: none !important;
    }
  }
```

---

## 🚀 LỆNH KHỞI TẠO DỰ ÁN

```bash
# 1. Tạo project
npx create-next-app@latest nexus-company --typescript --tailwind

# 2. Cài HeroUI
npm install @heroui/react framer-motion

# 3. Cài fonts & icons  
npm install react-icons

# 4. Cài HeroUI provider dependencies
npm install @react-aria/visually-hidden @react-stately/utils
```

```js
// tailwind.config.js
const { heroui } = require("@heroui/react");
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#6C63FF", light: "#A89CFF" },
        secondary: { DEFAULT: "#00C9A7" },
      }
    }
  },
  plugins: [heroui()]
};
```

---

> **Tip:** Dán nguyên prompt vào Claude/GPT-4 hoặc Cursor AI. Yêu cầu generate từng file một theo thứ tự: `tailwind.config` → `index.css` → `useScrollReveal.ts` → `Navbar` → `Hero` → ... → `App.tsx` để đảm bảo consistency.



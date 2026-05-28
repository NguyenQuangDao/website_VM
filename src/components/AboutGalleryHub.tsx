"use client";

import React, { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";

const DomeGallery = dynamic(() => import("@/components/react-bits/DomeGallery"), { ssr: false });
const CircularGallery = dynamic(() => import("@/components/react-bits/CircularGallery"), { ssr: false });
const Stack = dynamic(() => import("@/components/react-bits/Stack"), { ssr: false });
const MasonryInfinite = dynamic(() => import("@/components/react-bits/MasonryInfinite"), { ssr: false });
const ScrollStack = dynamic(() => import("@/components/react-bits/ScrollStack"), { ssr: false });
const ScrollStackItem = dynamic(() => import("@/components/react-bits/ScrollStack").then(mod => mod.ScrollStackItem), { ssr: false });

const galleryImages = [
  {
    id: "g1",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    text: "Hội thảo Công nghệ Tài chính VINMOC Toàn cầu",
    height: 600,
    url: "#"
  },
  {
    id: "g2",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80",
    text: "Không gian làm việc sáng tạo VINMOC Lab",
    height: 800,
    url: "#"
  },
  {
    id: "g3",
    image: "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?w=800&q=80",
    text: "Phiên thảo luận nhóm Phân tích dữ liệu & AI",
    height: 700,
    url: "#"
  },
  {
    id: "g4",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80",
    text: "Lễ ký kết Hợp tác chiến lược quốc tế",
    height: 900,
    url: "#"
  },
  {
    id: "g5",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
    text: "Core Team VINMOC đồng hành phát triển",
    height: 600,
    url: "#"
  },
  {
    id: "g6",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80",
    text: "Hợp tác phát triển ứng dụng Ebila AI",
    height: 750,
    url: "#"
  },
  {
    id: "g7",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80",
    text: "Lớp đào tạo thực chiến VINMOC Academy",
    height: 650,
    url: "#"
  },
  {
    id: "g8",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    text: "Hội thảo chia sẻ tư duy đầu tư thực chiến",
    height: 850,
    url: "#"
  }
];

export default function AboutGalleryHub() {
  const [activeTab, setActiveTab] = useState("dome");

  const tabs = [
    { id: "dome", label: "3D Dome View", desc: "Không gian 3D dạng vòm lập thể độc đáo, di chuột hoặc kéo thả để khám phá." },
    { id: "circle", label: "3D Cylinder View", desc: "Vòng xoay hình trụ WebGL chuyển động mượt mà theo cử chỉ kéo vuốt." },
    { id: "stack", label: "Card Stack", desc: "Thẻ hình ảnh xếp chồng nghệ thuật, hỗ trợ kéo/vuốt để bỏ qua hoặc xem tiếp." },
    { id: "masonry", label: "Infinite Masonry", desc: "Lưới ảnh Masonry cuộn dọc vô tận theo hướng ngược nhau ở 60fps." },
    { id: "timeline", label: "Timeline Stack", desc: "Dòng lịch sử ảnh xếp chồng ghim cố định đầy tính điện ảnh khi cuộn." }
  ];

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

  return (
    <div className="mt-12 flex flex-col items-center">
      {/* Premium Tab Selector Bar */}
      <div className="flex flex-wrap justify-center gap-2 rounded-full border border-white/5 bg-white/[0.01] p-1.5 backdrop-blur-md">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-2.5 rounded-full text-button-sm font-light tracking-wide transition-all duration-300 cursor-pointer ${
              activeTab === tab.id
                ? "bg-gold text-black border-gold font-normal shadow-[0_0_15px_rgba(212,175,55,0.25)]"
                : "bg-transparent text-white/50 border-transparent hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      {/* Tab Description Heading */}
      <p className="mt-5 text-center text-body-md font-light text-white/50 max-w-xl leading-relaxed">
        {tabs.find(t => t.id === activeTab)?.desc}
      </p>

      {/* Gallery Stage Box */}
      <div className="mt-10 relative w-full overflow-hidden">
        {activeTab === "dome" && (
          <div className="w-full h-[500px] md:h-[600px] relative rounded-[24px] border border-white/5 bg-white/[0.01] overflow-hidden">
            <DomeGallery images={domeImages} segments={32} fit={0.45} minRadius={500} />
          </div>
        )}
        
        {activeTab === "circle" && (
          <div className="w-full h-[500px] md:h-[600px] relative rounded-[24px] border border-white/5 bg-white/[0.01] overflow-hidden">
            <CircularGallery items={circularItems} bend={3.5} scrollSpeed={1.5} />
          </div>
        )}
        
        {activeTab === "stack" && (
          <div className="flex justify-center items-center h-[500px] md:h-[600px] rounded-[24px] border border-white/5 bg-white/[0.01] relative overflow-hidden">
            <div className="w-[300px] h-[380px] md:w-[350px] md:h-[450px] relative">
              <Stack cards={stackCards} randomRotation sensitivity={150} autoplay={true} />
            </div>
          </div>
        )}
        
        {activeTab === "masonry" && (
          <MasonryInfinite images={galleryImages} speed={35} />
        )}
        
        {activeTab === "timeline" && (
          <div className="w-full h-[500px] md:h-[600px] border border-white/5 bg-white/[0.01] rounded-[24px] overflow-hidden">
            <ScrollStack useWindowScroll={false} itemDistance={60} baseScale={0.88}>
              {galleryImages.map((img, idx) => (
                <ScrollStackItem key={img.id} itemClassName="h-80 border border-white/10 bg-[#070707] shadow-xl">
                  <div className="grid md:grid-cols-2 gap-6 h-full items-center p-2">
                    <div className="relative h-full w-full rounded-2xl overflow-hidden min-h-[160px] md:min-h-0 bg-white/5">
                      <Image src={img.image} alt={img.text} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                    </div>
                    <div className="flex flex-col justify-center text-left px-4">
                      <span className="text-gold text-heading-md font-mono">0{idx + 1}</span>
                      <h3 className="text-display-md text-white mt-2 leading-snug">{img.text}</h3>
                      <p className="text-body-md text-white/55 mt-2 font-light">
                        Những dấu mốc và hoạt động thực tế thể hiện tư duy học tập, cải tiến không ngừng tại hệ sinh thái tài chính công nghệ VINMOC.
                      </p>
                    </div>
                  </div>
                </ScrollStackItem>
              ))}
            </ScrollStack>
          </div>
        )}
      </div>
    </div>
  );
}

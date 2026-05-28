// "use client";

// import React, { useState } from "react";
// import Image from "next/image";
// import CircularGallery from "@/components/react-bits/CircularGallery";
// import DomeGallery from "@/components/react-bits/DomeGallery";
// import Stack from "@/components/react-bits/Stack";


// export default function HomeGalleryHub() {
//   const [activeTab, setActiveTab] = useState("stack");

//   const tabs = [
//     { id: "stack", label: "Card Stack", desc: "Thẻ hình ảnh xếp chồng nghệ thuật, vuốt ngang để xem ảnh tiếp theo." },
//     { id: "dome", label: "3D Dome View", desc: "Mô hình dạng vòm tròn 3D bao quanh bằng WebGL. Kéo thả để xoay góc nhìn." },
//     { id: "circle", label: "3D Cylinder View", desc: "Cột xoay hình trụ 3D bằng WebGL. Kéo ngang để khám phá hình ảnh." }
//   ];

  

//   return (
//     <div className="mt-12 flex flex-col items-center">
//       {/* Premium Tab Selector Bar */}
//       <div className="flex flex-wrap justify-center gap-2 rounded-full border border-white/5 bg-white/[0.01] p-1.5 backdrop-blur-md">
//         {tabs.map((tab) => (
//           <button
//             key={tab.id}
//             onClick={() => setActiveTab(tab.id)}
//             className={`px-6 py-2.5 rounded-full text-button-sm font-light tracking-wide transition-all duration-300 cursor-pointer ${activeTab === tab.id
//                 ? "bg-gold text-black border-gold font-normal shadow-[0_0_15px_rgba(212,175,55,0.25)]"
//                 : "bg-transparent text-white/50 border-transparent hover:text-white"
//               }`}
//           >
//             {tab.label}
//           </button>
//         ))}
//       </div>

//       {/* Tab Description Heading */}
//       <p className="mt-5 text-center text-body-md font-light text-white/50 max-w-xl leading-relaxed">
//         {tabs.find(t => t.id === activeTab)?.desc}
//       </p>

//       {/* Gallery Stage Box */}
//       <div className="mt-10 relative w-full overflow-hidden">
//         {activeTab === "dome" && (
//           <div className="w-full h-[450px] md:h-[550px] relative rounded-[24px] border border-white/5 bg-white/[0.01] overflow-hidden">
//             <DomeGallery images={domeImages} segments={30} fit={0.45} minRadius={450} />
//           </div>
//         )}

//         {activeTab === "circle" && (
//           <div className="w-full h-[450px] md:h-[550px] relative rounded-[24px] border border-white/5 bg-white/[0.01] overflow-hidden">
//             <CircularGallery items={circularItems} bend={3.5} scrollSpeed={1.5} />
//           </div>
//         )}

//         {activeTab === "stack" && (
//           <div className="flex justify-center items-center h-[450px] md:h-[550px] rounded-[24px] border border-white/5 bg-white/[0.01] relative overflow-hidden">
//             <div className="w-[300px] h-[380px] md:w-[320px] md:h-[420px] relative">
//               <Stack cards={stackCards} randomRotation sensitivity={150} autoplay={true} />
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

"use client";

import React, { useState } from "react";
import { Globe3D, GlobeMarker } from "@/components/ui/3d-globe";
import { useTranslation } from "react-i18next";
import SectionHeading from "./shared/SectionHeading";
import { RiGlobalLine, RiMapPinLine, RiCloseLine, RiZoomOutLine, RiZoomInLine } from "react-icons/ri";
import { motion, AnimatePresence } from "framer-motion";
import { Card, Avatar, Button, Chip } from "@heroui/react";

interface NetworkNode extends GlobeMarker {
  key: string;
  descriptionKey: string;
  defaultDescription: string;
  status: "active" | "planned";
  type: string;
}

const networkNodes: NetworkNode[] = [
  {
    lat: 21.0285,
    lng: 105.8542,
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=100&auto=format&fit=crop&q=60",
    label: "Vietnam",
    size: 2.2,
    key: "vietnam",
    descriptionKey: "home.world_connection.nodes.vietnam_desc",
    defaultDescription: "Trụ sở chính điều hành toàn bộ hệ sinh thái VINMOC toàn cầu, tập trung phát triển công nghệ, giáo dục và đầu tư.",
    status: "active",
    type: "Headquarters",
  },
  {
    lat: 1.3521,
    lng: 103.8198,
    src: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=100&auto=format&fit=crop&q=60",
    label: "Singapore",
    size: 1.8,
    key: "singapore",
    descriptionKey: "home.world_connection.nodes.singapore_desc",
    defaultDescription: "Trung tâm kết nối tài chính, đầu tư quốc tế và đối tác phát triển khu vực Đông Nam Á.",
    status: "active",
    type: "Regional Hub",
  },
  {
    lat: 37.5665,
    lng: 126.978,
    src: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=100&auto=format&fit=crop&q=60",
    label: "South Korea",
    size: 1.5,
    key: "korea",
    descriptionKey: "home.world_connection.nodes.korea_desc",
    defaultDescription: "Văn phòng liên minh chiến lược về nghiên cứu phát triển công nghệ AI, blockchain và đối tác truyền thông.",
    status: "active",
    type: "Strategic Partner",
  },
  {
    lat: 35.6762,
    lng: 139.6503,
    src: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=100&auto=format&fit=crop&q=60",
    label: "Japan",
    size: 1.5,
    key: "japan",
    descriptionKey: "home.world_connection.nodes.japan_desc",
    defaultDescription: "Đối tác chiến lược và chuyển giao công nghệ giáo dục, đào tạo nhân lực công nghệ cao toàn cầu.",
    status: "active",
    type: "Technology Hub",
  },
  {
    lat: 52.52,
    lng: 13.405,
    src: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=100&auto=format&fit=crop&q=60",
    label: "Germany",
    size: 1.5,
    key: "germany",
    descriptionKey: "home.world_connection.nodes.germany_desc",
    defaultDescription: "Cầu nối thương mại, chuyển giao công nghệ xanh và phát triển bền vững tại thị trường châu Âu.",
    status: "active",
    type: "Representative Office",
  },
  {
    lat: 40.7128,
    lng: -74.006,
    src: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=100&auto=format&fit=crop&q=60",
    label: "USA",
    size: 1.6,
    key: "usa",
    descriptionKey: "home.world_connection.nodes.usa_desc",
    defaultDescription: "Văn phòng xúc tiến đầu tư, kết nối các quỹ đầu tư tài chính và phát triển thị trường Bắc Mỹ.",
    status: "active",
    type: "Representative Office",
  },
  {
    lat: -33.8688,
    lng: 151.2093,
    src: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=100&auto=format&fit=crop&q=60",
    label: "Australia",
    size: 1.5,
    key: "australia",
    descriptionKey: "home.world_connection.nodes.australia_desc",
    defaultDescription: "Văn phòng đại diện phát triển giáo dục quốc tế, liên kết đào tạo đại học và học bổng du học.",
    status: "active",
    type: "Representative Office",
  },
  {
    lat: 16.5,
    lng: 112.0,
    src: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=100&auto=format&fit=crop&q=60",
    label: "Hoàng Sa (Vietnam)",
    size: 1.0,
    key: "hoang_sa",
    descriptionKey: "home.world_connection.nodes.hoang_sa_desc",
    defaultDescription: "Quần đảo Hoàng Sa thuộc chủ quyền thiêng liêng của Việt Nam. Nhà nước Việt Nam có đầy đủ bằng chứng lịch sử và cơ sở pháp lý để khẳng định chủ quyền này, phù hợp với luật pháp quốc tế cũng như Công ước của Liên hợp quốc về Luật Biển (UNCLOS).",
    status: "active",
    type: "Territory (Vietnam)",
  },
  {
    lat: 9.25,
    lng: 114.41,
    src: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=100&auto=format&fit=crop&q=60",
    label: "Trường Sa (Vietnam)",
    size: 1.0,
    key: "truong_sa",
    descriptionKey: "home.world_connection.nodes.truong_sa_desc",
    defaultDescription: "Quần đảo Trường Sa thuộc chủ quyền thiêng liêng của Việt Nam. Nhà nước Việt Nam có đầy đủ bằng chứng lịch sử và cơ sở pháp lý để khẳng định chủ quyền này, phù hợp với luật pháp quốc tế cũng như Công ước của Liên hợp quốc về Luật Biển (UNCLOS).",
    status: "active",
    type: "Territory (Vietnam)",
  },
];

export default function WorldConnectionGlobe() {
  const { t } = useTranslation();
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(networkNodes[0]);
  const [zoomDistance, setZoomDistance] = useState(5.4);
  const globeContainerRef = React.useRef<HTMLDivElement>(null);

  return (
    <section className="bg-black py-20 text-white lg:py-28 border-t border-white/5 relative z-10 overflow-hidden">
      {/* Dynamic Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="section-shell">
        <SectionHeading
          align="center"
          title={
            <>
              {t("home.world_connection.title", "Kết nối đa quốc gia &")} <span className="gradient-text">{t("home.world_connection.title_span", "Tầm nhìn Toàn cầu")}</span>
            </>
          }
          description={t("home.world_connection.desc", "VINMOC mở rộng sự hiện diện thông qua hệ sinh thái công nghệ, giáo dục đầu tư và liên minh đối tác tại các trung tâm tài chính lớn.")}
        />

        {/* Interactive 3D Globe Visualization */}
        <div
          ref={globeContainerRef}
          data-lenis-prevent
          className="relative min-h-[500px] lg:min-h-[600px] w-full overflow-hidden shadow-card"
        >
          <div className="absolute inset-0 w-full h-full flex items-center justify-center">
            <Globe3D
              markers={networkNodes}
              config={{
                atmosphereColor: "#c29c53", // Match gold branding
                atmosphereIntensity: 18,
                bumpScale: 3,
                autoRotateSpeed: 0.25,
                globeColor: "#0a0a18", // Slightly lighter default tint matching dark mode space
                ambientIntensity: 1.3, // Brighter ambient light
                pointLightIntensity: 2.5, // Brighter directional light
                enableZoom: false, // Disable default mouse scroll zooming to prevent scroll hijack
                minDistance: 3.5, // Allow closer zoom-in
                maxDistance: 10,
                zoomDistance: zoomDistance, // Bind external zoom distance state
              }}
              onMarkerClick={(marker) => {
                setSelectedNode(marker as NetworkNode);
              }}
            />
          </div>

          {/* Floating Zoom Slider Control Widget */}
          <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2 bg-black/75 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl shadow-xl">
            <Button
              isIconOnly
              size="sm"
              variant="ghost"
              className="text-neutral-400 hover:text-black min-w-6 w-6 h-6 rounded-full border-none"
              onPress={() => setZoomDistance(prev => Math.max(3.5, prev - 0.5))}
              aria-label="Zoom in"
            >
              <RiZoomInLine size={14} />
            </Button>
            <input
              type="range"
              min="3.5"
              max="10"
              step="0.1"
              value={zoomDistance}
              onChange={(e) => setZoomDistance(parseFloat(e.target.value))}
              className="w-20 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-gold"
            />
            <Button
              isIconOnly
              size="sm"
              variant="ghost"
              className="text-neutral-400 hover:text-black min-w-6 w-6 h-6 rounded-full border-none"
              onPress={() => setZoomDistance(prev => Math.min(10, prev + 0.5))}
              aria-label="Zoom out"
            >
              <RiZoomOutLine size={14} />
            </Button>
          </div>

          {/* Node details Popup using HeroUI components */}
          <AnimatePresence mode="wait">
            {selectedNode && (
              <motion.div
                key={selectedNode.key}
                initial={{ opacity: 0, x: "-50%", y: "-45%", scale: 0.96 }}
                animate={{ opacity: 1, x: "-50%", y: "-50%", scale: 1 }}
                exit={{ opacity: 0, x: "-50%", y: "-45%", scale: 0.96 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="absolute top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-[560px]"
              >
                <Card
                  className="relative border border-white/10 bg-black/60 shadow-2xl text-white rounded-2xl overflow-hidden"
                  variant="default"
                >
                  <Button
                    isIconOnly
                    size="sm"
                    variant="ghost"
                    onPress={() => setSelectedNode(null)}
                    className="absolute top-3 right-3 text-white hover:text-black min-w-8 w-8 h-8 rounded-full border-none z-30"
                  >
                    <RiCloseLine size={18} />
                  </Button>

                  <Card.Header className="flex items-start gap-4">
                    <div className="flex gap-3 items-center">
                      <Avatar
                        className="w-10 h-10 border-white/20 text-tiny shrink-0"
                        size="md"
                      >
                        <Avatar.Image
                          alt={selectedNode.label}
                          src={selectedNode.src}
                        />
                        <Avatar.Fallback>VM</Avatar.Fallback>
                      </Avatar>
                      <div className="flex flex-col gap-0.5 items-start justify-center">
                        <h4 className="text-sm font-bold leading-tight text-white tracking-wide">{selectedNode.label}</h4>
                        <span className="text-[10px] text-neutral-400 font-semibold">{selectedNode.type}</span>
                      </div>
                    </div>
                  </Card.Header>

                  <Card.Content className="px-5 pb-4 pt-1 text-xs leading-relaxed text-neutral-300 font-light">
                    <p>{t(selectedNode.descriptionKey, selectedNode.defaultDescription)}</p>
                  </Card.Content>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

interface RestrictedGalleryProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RestrictedGallery({ isOpen, onClose }: RestrictedGalleryProps) {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
    return () => { document.body.style.overflow = "auto"; };
  }, [isOpen]);

  const images = Array(6).fill("/images/restricted_gallery_art_1774790948334.png");

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, backdropFilter: "blur(0px)", scale: 0.95 }}
          animate={{ opacity: 1, backdropFilter: "blur(12px)", scale: 1 }}
          exit={{ opacity: 0, backdropFilter: "blur(0px)", scale: 1.05 }}
          transition={{ duration: 0.8, ease: "circOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center bg-[#1E2620]/95 overflow-y-auto"
        >
          <div className="w-full p-8 sticky top-0 flex justify-end z-[110] bg-gradient-to-b from-[#1E2620] to-transparent">
            <button 
              onClick={onClose}
              className="text-[#C8B382] font-['Cinzel'] tracking-widest hover:text-[#E2DDCB] transition-colors text-glow text-xl"
            >
              ✦ Return to Main Hall
            </button>
          </div>

          <div className="max-w-7xl w-full px-8 pb-32">
            <h2 className="text-4xl font-['Cinzel'] text-[#8FA08B] text-center mb-16 text-glow tracking-widest">
              The Restricted Section
            </h2>
            
            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 peer group-parent">
              {images.map((src, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.02 }}
                  className="break-inside-avoid relative group inline-block w-full cursor-crosshair transition-all duration-500"
                >
                  <img 
                    src={src} 
                    className="w-full h-auto rounded shadow-2xl border-2 border-[#1E2620] group-hover:border-[#4A5240] transition-colors duration-500" 
                    alt={`Art piece ${i+1}`} 
                  />
                  {/* Dim other images when one is hovered */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 pointer-events-none"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

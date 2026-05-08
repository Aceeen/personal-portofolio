import { FaGithub, FaExternalLinkAlt, FaGlobe, FaDatabase, FaMobileAlt, FaCode, FaStar, FaMagic } from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack marketplace with real-time inventory, payment processing, and admin dashboard",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    github: "#",
    live: "#",
    category: "Full-Stack",
    iconType: "globe",
    featured: true,
    stars: "",
    status: ""
  },
  {
    title: "Portfolio CMS",
    description: "Content management system built for artists and creators with drag-and-drop interface",
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    github: "#",
    live: "#",
    category: "Full-Stack",
    iconType: "database",
    featured: false,
    stars: "1.8k",
    status: "Live"
  },
  {
    title: "Mobile Fitness App",
    description: "Cross-platform fitness tracking app with workout plans and progress analytics",
    tech: ["React Native", "Firebase", "Redux"],
    github: "#",
    live: "#",
    category: "Mobile",
    iconType: "mobile",
    featured: false,
    stars: "1.2k",
    status: "In Development"
  },
  {
    title: "Code Snippet Manager",
    description: "Desktop app for organizing and searching code snippets with syntax highlighting",
    tech: ["Electron", "React", "SQLite"],
    github: "#",
    live: "#",
    category: "Desktop",
    iconType: "code",
    featured: true,
    stars: "",
    status: ""
  },
  {
    title: "Real-Time Chat",
    description: "WebSocket-based chat application with rooms, direct messages, and file sharing",
    tech: ["Socket.io", "Express", "Vue.js"],
    github: "#",
    live: "#",
    category: "Full-Stack",
    iconType: "globe",
    featured: false,
    stars: "1.5k",
    status: "Live"
  },
  {
    title: "Weather Dashboard",
    description: "Beautiful weather app with forecasts, maps, and customizable widgets",
    tech: ["React", "OpenWeather API", "Tailwind"],
    github: "#",
    live: "#",
    category: "Full-Stack",
    iconType: "globe",
    featured: false,
    stars: "750",
    status: "Live"
  }
];

const categories = ["All", "Full-Stack", "Mobile", "Desktop"];

export default function Vault() {
  const vaultRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState("All");
  const [isRevealed, setIsRevealed] = useState(false);
  const isRevealedRef = useRef(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: vaultRef.current,
          start: "top top",
          end: "+=150%", // Keep it pinned for exactly the same duration as the Hero doors
          pin: true,
          pinSpacing: true,
          scrub: 1, 
          onUpdate: (self) => {
            if (self.progress > 0.6 && !isRevealedRef.current) {
              isRevealedRef.current = true;
              setIsRevealed(true);
            } else if (self.progress <= 0.6 && isRevealedRef.current) {
              isRevealedRef.current = false;
              setIsRevealed(false);
            }
          }
        }
      });

      tl.fromTo(contentRef.current, 
        { scale: 0.8, filter: "blur(20px)", opacity: 0.4 },
        { scale: 1, filter: "blur(0px)", opacity: 1, ease: "power2.out" }
      );
    }, vaultRef);
    return () => ctx.revert();
  }, []);

  const filteredProjects = projects.filter(proj => 
    activeTab === "All" || proj.category === activeTab
  );

  const getIcon = (type: string) => {
    switch (type) {
      case 'globe': return <FaGlobe />;
      case 'database': return <FaDatabase />;
      case 'mobile': return <FaMobileAlt />;
      case 'code': return <FaCode />;
      default: return <FaGlobe />;
    }
  };

  return (
    <section ref={vaultRef} className="min-h-[80vh] bg-transparent pb-32 pt-16 px-8 flex justify-center items-center relative z-20 w-full overflow-hidden">
      <div ref={contentRef} className="max-w-6xl w-full">
        
        {/* Header Design */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-[#C8B382] rounded-lg flex items-center justify-center shadow-[0_0_30px_rgba(200,179,130,0.15)] relative overflow-hidden group">
            <FaCode className="text-[#1E2620] text-3xl" />
            <div className="absolute inset-0 bg-white/20 -translate-x-full rotate-45 group-hover:animate-shimmer transition-opacity"></div>
          </div>
        </div>

        <h2 className="text-5xl font-['Cinzel'] mb-4 text-center text-[#E2DDCB] font-bold tracking-widest">
          The Engineer's Vault
        </h2>
        
        <p className="text-center text-[#8FA08B] font-['Inter'] max-w-2xl mx-auto mb-12 leading-relaxed">
          A collection of projects spanning mobile, desktop, and full-stack development—each one a chapter in the ongoing story of innovation
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2 rounded border font-['Inter'] text-sm transition-all duration-300 ${
                activeTab === cat 
                  ? "bg-[#C8B382]/10 border-[#C8B382] text-[#E2DDCB] shadow-[0_0_15px_rgba(200,179,130,0.1)]"
                  : "bg-[#1E2620]/40 border-[#3A4234] text-[#8FA08B] hover:border-[#8FA08B]/50 hover:text-[#E2DDCB]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        {/* Animated Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, idx) => (
              <motion.div 
                layout
                variants={{
                  hidden: { opacity: 0, y: 30, scale: 0.95 },
                  visible: { opacity: 1, y: 0, scale: 1 }
                }}
                initial="hidden"
                animate={isRevealed ? "visible" : "hidden"}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                exit={{ opacity: 0, scale: 0.9, filter: "blur(4px)", transition: { duration: 0.2 } }}
                key={proj.title}
                className="bg-gradient-to-br from-[#4A5240]/80 to-[#3A4234]/80 backdrop-blur-sm rounded-xl p-8 relative flex flex-col group transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_15px_35px_rgba(0,0,0,0.4)] border-t border-l border-[#8FA08B]/20 border-r border-b border-[#1E2620]/60 hover:border-[#8FA08B]/50"
              >
                {/* Embedded Glow on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#8FA08B]/0 to-[#C8B382]/0 group-hover:from-[#8FA08B]/5 group-hover:to-[#C8B382]/5 rounded-xl transition-all duration-500 pointer-events-none"></div>

                {/* Card Header Row */}
                <div className="flex justify-between items-start mb-6 align-top">
                  <div className="w-12 h-12 bg-[#C8B382] rounded-md flex items-center justify-center text-[#1E2620] text-xl shadow-[0_5px_15px_rgba(200,179,130,0.2)]">
                    {getIcon(proj.iconType)}
                  </div>
                  
                  {proj.featured ? (
                    <div className="flex items-center gap-1.5 bg-[#C8B382]/20 border border-[#C8B382]/40 text-[#C8B382] px-3 py-1.5 rounded-sm text-[10px] font-bold tracking-wider relative overflow-hidden group/tag mt-1">
                      <FaMagic className="text-xs" />
                      FEATURED
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover/tag:animate-shimmer"></div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-end gap-1 mt-1">
                      <div className="flex items-center gap-1.5 text-[#E2DDCB]/90 text-sm font-semibold">
                        <FaStar className="text-[#C8B382]" />
                        {proj.stars}
                      </div>
                      <div className="border border-[#8FA08B]/30 bg-[#8FA08B]/10 text-[#8FA08B] px-2 py-0.5 rounded text-[10px] font-mono">
                        {proj.status}
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Content */}
                <h3 className="text-[22px] font-bold font-['Playfair_Display'] text-[#E2DDCB] mb-3 group-hover:text-[#C8B382] transition-colors">{proj.title}</h3>
                <p className="text-[#E2DDCB]/70 font-['Inter'] leading-relaxed mb-8 flex-grow text-sm">{proj.description}</p>
                
                {/* Tech Pills */}
                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                  {proj.tech.map((t, i) => (
                    <span key={i} className="text-xs font-['Inter'] font-medium bg-[#1E2620]/60 text-[#8FA08B] px-3 py-1.5 rounded-full border border-[#1E2620]">
                      {t}
                    </span>
                  ))}
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-3 mt-auto relative z-10">
                  <a href={proj.github} className="flex-1 flex items-center justify-center gap-2 bg-[#1E2620]/80 hover:bg-[#1E2620] text-[#E2DDCB] border border-[#3A4234] hover:border-[#8FA08B]/50 py-2.5 rounded transition-all group/btn">
                    <FaGithub className="text-sm text-[#8FA08B] group-hover/btn:text-[#E2DDCB] transition-colors" />
                    <span className="text-sm font-medium">Code</span>
                  </a>
                  <a href={proj.live} className="flex-1 flex items-center justify-center gap-2 bg-[#C8B382]/10 hover:bg-[#C8B382] text-[#C8B382] hover:text-[#1E2620] border border-[#C8B382]/30 hover:border-[#C8B382] shadow-[0_0_10px_rgba(200,179,130,0.05)] hover:shadow-[0_0_20px_rgba(200,179,130,0.3)] py-2.5 rounded transition-all">
                    <FaExternalLinkAlt className="text-xs" />
                    <span className="text-sm font-medium">Demo</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

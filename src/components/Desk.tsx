import { FaGithub, FaLinkedin, FaCode, FaServer, FaMobileAlt } from "react-icons/fa";
import { motion } from "framer-motion";

interface DeskProps {
  onUnlockGallery: () => void;
}

export default function Desk({ onUnlockGallery }: DeskProps) {
  return (
    <section className="min-h-screen bg-[#3A4234]/30 py-24 px-8 flex justify-center items-center relative z-20">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Card 1: Portrait */}
        <motion.div 
          className="md:col-span-4 md:row-span-2 relative p-4 bg-[#1E2620] border border-[#C8B382]/40 rounded-2xl shadow-2xl overflow-hidden group min-h-[400px]"
          whileHover={{ scale: 1.01, y: -2 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="absolute inset-0 border border-[#C8B382]/20 m-4 rounded-xl pointer-events-none z-10 transition-colors group-hover:border-[#C8B382]/50"></div>
          <div className="w-full h-full overflow-hidden rounded-xl relative">
            <motion.img 
              initial={{ scale: 1.1 }}
              whileHover={{ scale: 1.15 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              src="/images/engineer_portrait_1774790900996.png" 
              alt="Portrait of the Engineer" 
              className="absolute inset-0 w-full h-full object-cover filter sepia-[0.3] brightness-90 saturate-[0.8]"
            />
          </div>
        </motion.div>

        {/* Card 2: Bio & Links */}
        <motion.div 
          className="md:col-span-8 md:row-span-1 p-8 md:p-10 bg-[#1E2620]/80 backdrop-blur-sm rounded-2xl border border-[#8FA08B]/30 flex flex-col justify-between group"
          whileHover={{ scale: 1.01, y: -2, boxShadow: "0 10px 30px rgba(143,160,139,0.15)" }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div>
            <h2 className="text-4xl font-['Cinzel'] mb-6 text-[#C8B382] group-hover:text-glow transition-all">The Keeper's Desk</h2>
            
            <p className="text-lg leading-relaxed text-[#E2DDCB]/90 font-['Inter'] mb-6">
              I am a Full-Stack Engineer who bridges the gap between strict system architecture and organic user experiences. I apply the same pixel-perfect attention to detail required in UI/UX to my backend data structures.
            </p>
            
            <p className="text-lg leading-relaxed text-[#E2DDCB]/90 font-['Inter'] mb-8">
              When I am not compiling code, I study faces and forms. But the archives holding my semi-realism portraits are kept in the{" "}
              <span 
                onClick={onUnlockGallery}
                className="font-bold relative inline-block cursor-pointer text-glow transition-all duration-300 hover:text-[#8FA08B] group/secret"
                style={{ cursor: "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"%238FA08B\"><path d=\"M12.61,16.61C10.85,16.61 9.42,15.18 9.42,13.42C9.42,11.66 10.85,10.23 12.61,10.23C14.37,10.23 15.8,11.66 15.8,13.42C15.8,15.18 14.37,16.61 12.61,16.61M12.61,6.86C8.97,6.86 6.03,9.81 6.03,13.42C6.03,17.04 8.97,20 12.61,20C16.25,20 19.19,17.04 19.19,13.42C19.19,9.81 16.25,6.86 12.61,6.86M2,2H6V6H10V10H6V14C6,14.54 6.22,15.02 6.57,15.38C6.93,15.74 7.42,15.96 7.96,15.96H10V20H7.96C6.31,20 4.81,19.33 3.73,18.25C2.65,17.17 1.98,15.67 1.98,14V10H2V2Z\"/></svg>') 12 12, auto" }}
                title="Unlock the hidden gallery"
              >
                Restricted Section
                {/* Tiny CSS sparks effect */}
                <span className="absolute -top-1 -right-2 w-1 h-1 bg-[#8FA08B] rounded-full opacity-0 group-hover/secret:animate-spark delay-75"></span>
                <span className="absolute top-1 -right-4 w-1 h-1 bg-[#C8B382] rounded-full opacity-0 group-hover/secret:animate-spark delay-150"></span>
                <span className="absolute bottom-1 -left-2 w-1.5 h-1.5 bg-[#8FA08B] rounded-full opacity-0 group-hover/secret:animate-spark"></span>
              </span>
              ...
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-2">
            <button className="flex items-center gap-3 px-8 py-3 bg-[#C8B382]/10 border border-[#C8B382] text-[#C8B382] font-['Cinzel'] tracking-wider rounded-lg hover:bg-[#C8B382] hover:text-[#1E2620] transition-colors duration-300 shadow-[0_0_15px_rgba(200,179,130,0.1)] hover:shadow-[0_0_20px_rgba(200,179,130,0.4)]">
              Download Resume
            </button>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-3 border border-[#8FA08B]/50 text-[#8FA08B] font-['Inter'] rounded-lg hover:border-[#8FA08B] hover:text-[#E2DDCB] hover:bg-[#8FA08B]/10 transition-colors duration-300">
              <FaGithub className="text-xl" />
              <span>GitHub</span>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-3 border border-[#8FA08B]/50 text-[#8FA08B] font-['Inter'] rounded-lg hover:border-[#8FA08B] hover:text-[#E2DDCB] hover:bg-[#8FA08B]/10 transition-colors duration-300">
              <FaLinkedin className="text-xl" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        {/* Card 3: Frontend Mastery */}
        <motion.div 
          className="md:col-span-3 md:row-span-1 bg-[#1E2620]/80 border border-[#8FA08B]/40 p-6 rounded-2xl backdrop-blur-sm shadow-xl flex flex-col justify-between overflow-hidden relative group"
          whileHover={{ scale: 1.03, y: -4, boxShadow: "0 10px 30px rgba(143,160,139,0.2)" }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#8FA08B]/5 rounded-full blur-xl group-hover:bg-[#8FA08B]/15 transition-colors"></div>
          <div className="flex items-center gap-3 mb-6 relative z-10">
            <div className="w-10 h-10 bg-[#8FA08B]/10 rounded-lg flex items-center justify-center text-[#8FA08B] text-xl group-hover:bg-[#8FA08B]/20 transition-colors shadow-[0_0_15px_rgba(143,160,139,0.1)]">
              <FaCode />
            </div>
            <h4 className="text-lg font-['Playfair_Display'] text-[#E2DDCB]">Frontend</h4>
          </div>
          <div className="flex flex-wrap gap-2.5 relative z-10 mt-auto">
            {['React', 'Vue', 'TypeScript'].map((tech, i) => (
              <motion.span 
                key={tech} 
                className="bg-[#3A4234]/60 text-[#8FA08B] text-xs font-['Inter'] px-3 py-1.5 rounded-md border border-[#8FA08B]/20 shadow-sm"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Card 4: Backend Architecture */}
        <motion.div 
          className="md:col-span-3 md:row-span-1 bg-[#1E2620]/80 border border-[#C8B382]/40 p-6 rounded-2xl backdrop-blur-sm shadow-xl flex flex-col justify-between overflow-hidden relative group"
          whileHover={{ scale: 1.03, y: -4, boxShadow: "0 10px 30px rgba(200,179,130,0.2)" }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#C8B382]/5 rounded-full blur-xl group-hover:bg-[#C8B382]/15 transition-colors"></div>
          <div className="flex items-center gap-3 mb-6 relative z-10">
            <div className="w-10 h-10 bg-[#C8B382]/10 rounded-lg flex items-center justify-center text-[#C8B382] text-xl group-hover:bg-[#C8B382]/20 transition-colors shadow-[0_0_15px_rgba(200,179,130,0.1)]">
              <FaServer />
            </div>
            <h4 className="text-lg font-['Playfair_Display'] text-[#E2DDCB]">Backend</h4>
          </div>
          <div className="flex flex-wrap gap-2.5 relative z-10 mt-auto">
            {['Node.js', 'Python', 'PostgreSQL'].map((tech, i) => (
              <motion.span 
                key={tech} 
                className="bg-[#C8B382]/10 text-[#C8B382] text-xs font-['Inter'] px-3 py-1.5 rounded-md border border-[#C8B382]/30 shadow-sm"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Card 5: Mobile Platforms */}
        <motion.div 
          className="md:col-span-2 md:row-span-1 bg-[#1E2620]/80 border border-[#4A5240]/80 p-6 rounded-2xl backdrop-blur-sm shadow-xl flex flex-col justify-between overflow-hidden relative group hover:border-[#8FA08B]/50"
          whileHover={{ scale: 1.03, y: -4, boxShadow: "0 10px 30px rgba(143,160,139,0.1)" }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#4A5240]/10 rounded-full blur-xl group-hover:bg-[#4A5240]/30 transition-colors"></div>
          <div className="flex items-center gap-3 mb-6 relative z-10">
            <div className="w-10 h-10 bg-[#4A5240]/40 rounded-lg flex items-center justify-center text-[#E2DDCB]/70 text-xl group-hover:text-[#8FA08B] transition-colors">
              <FaMobileAlt />
            </div>
            <h4 className="text-lg font-['Playfair_Display'] text-[#E2DDCB]">Mobile</h4>
          </div>
          <div className="flex flex-wrap gap-2.5 relative z-10 mt-auto">
            {['React Native', 'Swift'].map((tech, i) => (
              <motion.span 
                key={tech} 
                className="bg-[#3A4234]/40 text-[#E2DDCB]/80 text-xs font-['Inter'] px-3 py-1.5 rounded-md border border-[#4A5240]"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.6, ease: "easeInOut" }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}

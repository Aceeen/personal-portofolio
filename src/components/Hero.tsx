import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaComputerMouse } from "react-icons/fa6";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=150%", // Scroll distance to open doors
          scrub: 1, // Smooth scrubbing
          pin: true,
          pinSpacing: false,
        },
      });

      // Fade out text first
      tl.to(textRef.current, { opacity: 0, duration: 2 })
        // Then slide doors apart and scale up slightly (pushing into the vault)
        .to(leftDoorRef.current, { x: "-100%", duration: 4 }, "startDoors")
        .to(rightDoorRef.current, { x: "100%", duration: 4 }, "startDoors")
        .to(containerRef.current, { scale: 1.1, duration: 4 }, "startDoors");
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="absolute top-0 left-0 w-full h-screen overflow-hidden bg-transparent text-center z-50 flex text-[#E2DDCB] pointer-events-none">
      {/* Background vault opening that is revealed when doors slide, will be transparent if we want the actual next section to show, but since it's pinned, we probably just want a deep black abyss until we scroll past */}
      
      {/* Left Door */}
      <div 
        ref={leftDoorRef}
        className="pointer-events-auto absolute top-0 left-0 w-1/2 h-full bg-[#3A4234] border-r-4 border-black/50 shadow-2xl shadow-black origin-left flex items-center justify-end overflow-hidden"
      >
        {/* Ornate detail */}
        <div className="h-[80%] w-2/3 border-4 border-[#C8B382]/30 rounded-l-full mr-4 opacity-50 absolute left-4"></div>
      </div>

      {/* Right Door */}
      <div 
        ref={rightDoorRef}
        className="pointer-events-auto absolute top-0 right-0 w-1/2 h-full bg-[#3A4234] border-l-4 border-black/50 shadow-2xl shadow-black origin-right flex items-center justify-start overflow-hidden"
      >
        {/* Ornate detail */}
        <div className="h-[80%] w-2/3 border-4 border-[#C8B382]/30 rounded-r-full ml-4 opacity-50 absolute right-4"></div>
      </div>

      {/* Floating Center Content */}
      <div ref={textRef} className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-20">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-wider text-glow font-['Playfair_Display']">Welcome to the Archives.</h1>
        <p className="text-lg md:text-2xl text-[#8FA08B] font-['Inter']">Full-Stack Software Engineer.</p>
        
        <div className="absolute bottom-12 flex flex-col items-center opacity-70 animate-bounce text-[#8FA08B]">
          <FaComputerMouse className="text-3xl mb-2" />
          <span className="text-sm font-['Fira_Code'] uppercase tracking-widest text-glow">Scroll to enter</span>
        </div>
      </div>
    </div>
  );
}

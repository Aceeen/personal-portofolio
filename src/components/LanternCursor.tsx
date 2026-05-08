import { useEffect, useRef } from "react";

export default function LanternCursor() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      // Throttle updates using requestAnimationFrame for performance
      if (overlayRef.current) {
        animationFrameId = requestAnimationFrame(() => {
          overlayRef.current!.style.setProperty('--x', `${e.clientX}px`);
          overlayRef.current!.style.setProperty('--y', `${e.clientY}px`);
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div 
      ref={overlayRef}
      className="pointer-events-none fixed inset-0 z-[100] transition-opacity duration-300"
      style={{
        background: "radial-gradient(300px circle at var(--x, 50vw) var(--y, 50vh), rgba(200, 179, 130, 0.15), transparent 40%)",
        mixBlendMode: "screen",
      }}
    />
  );
}

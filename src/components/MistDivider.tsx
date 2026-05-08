export default function MistDivider({ 
  fromColor = "transparent", 
  toColor = "transparent" 
}: { 
  fromColor?: string; 
  toColor?: string; 
}) {
  return (
    <div 
      className="w-full h-48 relative z-10 pointer-events-none overflow-hidden"
      style={{
        background: `linear-gradient(to bottom, ${fromColor}, ${toColor})`,
      }}
    >
      {/* Animated fog layer */}
      <div 
        className="absolute inset-0 opacity-40 mix-blend-screen"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, rgba(143,160,139,0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(200,179,130,0.05) 0%, transparent 50%)
          `,
          backgroundSize: "200% 200%",
          animation: "bgPan 20s ease-in-out infinite alternate"
        }}
      />
    </div>
  );
}

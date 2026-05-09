"use client";

export function BackgroundOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Gradient mesh background */}
      <div className="absolute inset-0 gradient-mesh" />
      
      {/* Floating orbs */}
      <div 
        className="orb orb-1 absolute w-[600px] h-[600px] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, oklch(0.55 0.25 270 / 0.15) 0%, transparent 70%)",
          top: "-10%",
          left: "-10%",
        }}
      />
      <div 
        className="orb orb-2 absolute w-[500px] h-[500px] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, oklch(0.7 0.15 200 / 0.12) 0%, transparent 70%)",
          top: "40%",
          right: "-5%",
        }}
      />
      <div 
        className="orb orb-3 absolute w-[400px] h-[400px] rounded-full blur-3xl"
        style={{
          background: "radial-gradient(circle, oklch(0.65 0.17 160 / 0.1) 0%, transparent 70%)",
          bottom: "-5%",
          left: "30%",
        }}
      />
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(oklch(0.2 0.02 270) 1px, transparent 1px),
            linear-gradient(90deg, oklch(0.2 0.02 270) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}

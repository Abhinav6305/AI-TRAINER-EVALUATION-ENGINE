import { motion } from 'framer-motion'

export function BackgroundOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Large violet orb */}
      <motion.div
        className="orb orb-1 absolute -top-40 -left-40 w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, oklch(0.55 0.25 270 / 0.3) 0%, transparent 70%)',
        }}
      />

      {/* Cyan orb */}
      <motion.div
        className="orb orb-2 absolute top-1/3 -right-32 w-80 h-80 rounded-full"
        style={{
          background: 'radial-gradient(circle, oklch(0.7 0.15 200 / 0.25) 0%, transparent 70%)',
        }}
      />

      {/* Emerald orb */}
      <motion.div
        className="orb orb-3 absolute -bottom-20 left-1/4 w-72 h-72 rounded-full"
        style={{
          background: 'radial-gradient(circle, oklch(0.65 0.17 160 / 0.2) 0%, transparent 70%)',
        }}
      />

      {/* Small accent orb */}
      <motion.div
        className="orb orb-1 absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full"
        style={{
          background: 'radial-gradient(circle, oklch(0.75 0.15 75 / 0.15) 0%, transparent 70%)',
        }}
      />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  )
}

import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section className="relative flex items-center justify-center h-[70vh] text-center">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-7xl font-extrabold"
        style={{ textShadow: '0 0 30px #00E6A0' }}
      >
        Train. <span className="text-neonBlue">Connect</span>. <span className="text-neonPink">Rise</span>.
      </motion.h1>
      <div className="absolute inset-0 -z-10 opacity-40 bg-[radial-gradient(circle_at_20%_20%,#00E6A040,transparent_40%),radial-gradient(circle_at_80%_30%,#0077FF40,transparent_40%),radial-gradient(circle_at_50%_80%,#FF336640,transparent_40%)]" />
    </section>
  )
}


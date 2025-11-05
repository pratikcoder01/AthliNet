import { motion } from 'framer-motion'

export function AICoach() {
  return (
    <section className="max-w-6xl mx-auto p-6">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} className="rounded-2xl p-6 bg-white/5 backdrop-blur border border-white/10">
        <h2 className="text-2xl font-bold mb-2">AI Coach</h2>
        <p className="opacity-80">Upload a training video to get pose analysis and real-time feedback.</p>
      </motion.div>
    </section>
  )
}


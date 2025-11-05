import { motion } from 'framer-motion'

export function ChallengeCarousel() {
  const items = [
    { title: '30-Day Run Streak', color: 'from-neonBlue' },
    { title: 'Push-up Madness', color: 'from-neonGreen' },
    { title: 'Zen Mobility', color: 'from-neonPink' }
  ]
  return (
    <section className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Challenges</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {items.map((c, i) => (
          <motion.div key={i} initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.1 }} className="rounded-xl p-6 bg-gradient-to-br from-white/10 to-transparent border border-white/10">
            <div className={`h-1 w-24 bg-gradient-to-r ${c.color} to-white/0 mb-3`} />
            <div className="text-xl font-semibold">{c.title}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}


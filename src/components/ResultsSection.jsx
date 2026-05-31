import { motion } from 'framer-motion'

export default function ResultsSection({ stats }) {

  const cards = [
    {
      title: 'SCREEN TIME',
      value: stats.screenYears,
      color: 'text-purple-400',
    },
    {
      title: 'SLEEP',
      value: stats.sleepYears,
      color: 'text-cyan-400',
    },
    {
      title: 'STUDY',
      value: stats.studyYears,
      color: 'text-green-400',
    },
    {
      title: 'GAMING',
      value: stats.gamingYears,
      color: 'text-red-400',
    },
    {
      title: 'MUSIC',
      value: stats.musicYears,
      color: 'text-pink-400',
    },
  ]

  return (
    <section
    id="stats"
      className="
        min-h-screen
        px-6
        py-24
      "
    >

      <h2 className="
        text-6xl
        font-black
        text-center
        mb-20
      ">
        Your Life Statistics
      </h2>

      <div className="
        grid
        grid-cols-1
        md:grid-cols-2
        lg:grid-cols-3
        gap-8
        max-w-7xl
        mx-auto
      ">

        {cards.map((card, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="
              glass
              rounded-3xl
              p-10
              min-h-75
              flex
              flex-col
              justify-center
            "
          >

            <p className="
              text-slate-400
              text-lg
              mb-4
            ">
              {card.title}
            </p>

            <h1 className={`
              text-7xl
              font-black
              ${card.color}
            `}>
              {card.value}
            </h1>

            <p className="
              mt-4
              text-2xl
              font-semibold
            ">
              YEARS
            </p>

          </motion.div>

          

        ))}

      </div>

    </section>

    
  )
}
import { motion } from 'framer-motion'

export default function StorySection({ stats }) {

  const stories = [
    {
      title: 'SCREEN TIME',
      value: stats.screenYears,
      description: 'YEARS staring at screens.',
      color: 'text-purple-400',
    },

    {
      title: 'SLEEP',
      value: stats.sleepYears,
      description: 'YEARS spent sleeping.',
      color: 'text-cyan-400',
    },

    {
      title: 'STUDY',
      value: stats.studyYears,
      description: 'YEARS learning and growing.',
      color: 'text-green-400',
    },

    {
      title: 'GAMING',
      value: stats.gamingYears,
      description: 'YEARS inside virtual worlds.',
      color: 'text-red-400',
    },

    {
      title: 'MUSIC',
      value: stats.musicYears,
      description: 'YEARS listening to music.',
      color: 'text-pink-400',
    },
  ]

  return (
    <section>

      {stories.map((story, index) => (

        <motion.div
          key={index}
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="
            min-h-screen
            flex
            items-center
            justify-center
            text-center
            px-6
          "
        >

          <div>

            <p className="
              uppercase
              tracking-[0.3em]
              text-slate-400
              mb-6
            ">
              {story.title}
            </p>

            <h1 className={`
              text-7xl
              md:text-8xl
              lg:text-[10rem]
              font-black
              ${story.color}
            `}>
              {story.value}
            </h1>

            <p className="
              text-3xl
              md:text-5xl
              font-bold
              mt-6
              max-w-3xl
            ">
              {story.description}
            </p>

          </div>

        </motion.div>

      ))}

    </section>
  )
}
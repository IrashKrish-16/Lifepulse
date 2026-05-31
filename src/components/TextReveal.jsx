import { motion } from 'framer-motion'

export default function TextReveal({
  text,
  className = '',
}) {

  const words = text.split(' ')

  return (
    <div
      className={`
        flex
        flex-wrap
        justify-center
        overflow-hidden
        ${className}
      `}
    >

      {words.map((word, index) => (

        <motion.span
          key={index}
          initial={{
            opacity: 0,
            y: 100,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            delay: index * 0.06,
          }}
          viewport={{
            once: true,
          }}
          className="
            mr-4
            inline-block
          "
        >
          {word}
        </motion.span>

      ))}

    </div>
  )
}
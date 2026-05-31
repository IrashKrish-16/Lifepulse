
import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'

export default function Hero() {
  return (
    <section
    id = "hero" 
    className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">

      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="
          absolute
          top-[-200px]
          left-[-200px]
          w-[500px]
          h-[500px]
          bg-purple-600/30
          blur-3xl
          rounded-full
        " />

        <div className="
          absolute
          bottom-[-200px]
          right-[-200px]
          w-[500px]
          h-125
          bg-cyan-500/20
          blur-3xl
          rounded-full
        " />

      </div>

      {/* Grid Overlay */}
      <div className="
        absolute
        inset-0
        bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]
        bg-size-[40px_40px]
      " />

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center max-w-5xl"
      >

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="uppercase tracking-[0.3em] text-purple-300 text-sm mb-6"
        >
          Welcome To LifePulse
        </motion.p>

        <motion.h1
  initial={{ opacity: 0, scale: 0.95 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ delay: 0.2, duration: 1 }}
  className="
    text-5xl
    md:text-7xl
    lg:text-8xl
    font-black
    leading-tight
  "
>
  YOUR LIFE
  <br />

  <span className="
    bg-gradient-to-r
    from-purple-400
    to-cyan-400
    bg-clip-text
    text-transparent
  ">
    IN NUMBERS
  </span>
</motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="
            mt-8
            text-slate-300
            text-lg
            md:text-xl
            max-w-2xl
            mx-auto
            leading-relaxed
          "
        >
          Discover how much time you spent sleeping,
          scrolling, studying, gaming, and living.
        </motion.p>

        <motion.a
          href="#input"
          whileHover={{
            scale: 1.05,
            boxShadow: '0 0 40px rgba(124,58,237,0.7)',
          }}
          whileTap={{ scale: 0.95 }}
          className="
            mt-10
            px-8
            py-4
            rounded-2xl
            bg-purple-600
            hover:bg-purple-500
            transition-all
            flex
            items-center
            gap-3
            mx-auto
            text-lg
            font-semibold
          "
        >
          Analyze My Life
          <FiArrowRight />
        </motion.a>

      </motion.div>

    </section>
  )
}
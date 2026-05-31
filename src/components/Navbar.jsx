import { motion } from 'framer-motion'

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="
        fixed
        top-6
        left-1/2
        -translate-x-1/2
        z-50
        w-[90%]
        max-w-6xl
      "
    >
      <div className="
        glass
        rounded-2xl
        px-6
        py-4
        flex
        items-center
        justify-between
      ">

        {/* Logo */}
        <h1 className="
          text-2xl
          font-black
          bg-linear-to-r
          from-purple-400
          to-cyan-400
          bg-clip-text
          text-transparent
        ">
          LifePulse
        </h1>

        {/* Nav Links */}
        <div className="
          hidden
          md:flex
          items-center
          gap-8
          text-slate-300
        ">
          <a href="#hero" className="hover:text-white transition-all">
            Home
          </a>

          <a href="#stats" className="hover:text-white transition-all">
            Stats
          </a>

          <a href="#insights" className="hover:text-white transition-all">
            Insights
          </a>
        </div>

        {/* Button */}
        <a
  href="#input"
  className="
    px-5
    py-2
    rounded-xl
    bg-purple-600
    hover:bg-purple-500
    transition-all
    text-sm
    font-semibold
  "
>
  Start
</a>
      </div>
    </motion.nav>
  )
}
import TextReveal from './TextReveal'

export default function ScrollNarrative() {

  return (
    <section
      className="
        min-h-[300vh]
        relative
      "
    >

      <div className="
        sticky
        top-0
        h-screen
        flex
        items-center
        justify-center
        px-6
      ">

        <div className="
          max-w-5xl
          space-y-32
          text-center
        ">

          <TextReveal
            text="You are literally watching your life disappear hour by hour."
            className="
              text-5xl
              md:text-7xl
              font-black
              leading-tight
            "
          />

          <TextReveal
            text="Every scroll. Every click. Every habit shapes your future."
            className="
              text-4xl
              md:text-6xl
              font-bold
              text-purple-300
              leading-tight
            "
          />

          <TextReveal
            text="Your routines are quietly building the person you become."
            className="
              text-4xl
              md:text-6xl
              font-bold
              text-cyan-300
              leading-tight
            "
          />

        </div>

      </div>

    </section>
  )
}
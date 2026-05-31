import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CinematicScroll() {

  const sectionRef = useRef(null)

  useEffect(() => {

    const ctx = gsap.context(() => {

      gsap.to('.zoom-text', {
        scale: 1.4,
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=1500',
          scrub: true,
          pin: true,
        },
      })

      gsap.fromTo(
        '.parallax-bg',
        {
          y: -100,
        },
        {
          y: 100,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      )

    }, sectionRef)

    return () => ctx.revert()

  }, [])

  return (
    <section
      ref={sectionRef}
      className="
        relative
        h-[200vh]
        overflow-hidden
      "
    >

      {/* Background */}
      <div className="
        parallax-bg
        absolute
        inset-0
        flex
        items-center
        justify-center
      ">

        <div className="
          w-[700px]
          h-[700px]
          rounded-full
          bg-purple-500/20
          blur-3xl
        " />

      </div>

      {/* Main Content */}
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
          zoom-text
          text-center
          max-w-5xl
        ">

          <p className="
            uppercase
            tracking-[0.4em]
            text-slate-400
            mb-8
          ">
            YOUR DIGITAL LIFE
          </p>

          <h1 className="
            text-6xl
            md:text-8xl
            lg:text-[10rem]
            font-black
            leading-none
          ">
            Every
            <br />

            <span className="
              bg-gradient-to-r
              from-purple-400
              to-cyan-400
              bg-clip-text
              text-transparent
            ">
              SECOND
            </span>

            <br />

            Matters
          </h1>

        </div>

      </div>

    </section>
  )
}
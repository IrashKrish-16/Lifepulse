import { useMemo } from 'react'

export default function AIInsights({ data }) {

  const insights = useMemo(() => {

    const messages = []

    // Screen Time
    if (data.screenTime >= 8) {
      messages.push(
        'You spend a huge portion of your life consuming digital content.'
      )
    } else {
      messages.push(
        'Your screen habits are relatively balanced.'
      )
    }

    // Sleep
    if (data.sleep < 6) {
      messages.push(
        'Your sleep schedule may affect long-term energy and focus.'
      )
    } else {
      messages.push(
        'Your sleep habits suggest decent recovery and balance.'
      )
    }

    // Study
    if (data.study >= 5) {
      messages.push(
        'You show strong signs of discipline and long-term ambition.'
      )
    } else {
      messages.push(
        'Your study consistency could improve for greater growth.'
      )
    }

    // Gaming
    if (data.gaming >= 5) {
      messages.push(
        'Gaming is taking a significant amount of your daily attention.'
      )
    }

    // Music
    if (data.music >= 4) {
      messages.push(
        'Music appears to be an important emotional escape in your life.'
      )
    }

    return messages

  }, [data])

  return (
    <section
      className="
        min-h-screen
        px-6
        py-24
      "
    >

      <div className="
        max-w-6xl
        mx-auto
      ">

        <h2 className="
          text-6xl
          font-black
          text-center
          mb-20
        ">
          AI Insights
        </h2>

        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          gap-8
        ">

          {insights.map((text, index) => (

            <div
              key={index}
              className="
                glass
                rounded-3xl
                p-10
                min-h-[220px]
                flex
                items-center
              "
            >

              <p className="
                text-2xl
                leading-relaxed
                text-slate-200
              ">
                {text}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}
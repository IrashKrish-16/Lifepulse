import { useState } from 'react'
import { generateInsights } from '../services/ai'

export default function AIReport({ data }) {

  const [loading, setLoading] = useState(false)
  const [report, setReport] = useState('')

  const handleGenerate = async () => {

    try {

      setLoading(true)

      const result = await generateInsights(data)

      setReport(result)

    } catch (error) {

      console.error(error)

      setReport('Failed to generate AI insights.')

    } finally {

      setLoading(false)

    }

  }

  return (
    <section
      className="
        min-h-screen
        px-6
        py-24
      "
    >

      <div className="
        max-w-5xl
        mx-auto
      ">

        <h2 className="
          text-6xl
          font-black
          text-center
          mb-12
        ">
          AI Life Analysis
        </h2>

        <div className="
          glass
          rounded-3xl
          p-10
        ">

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="
              px-8
              py-4
              rounded-2xl
              bg-purple-600
              hover:bg-purple-500
              transition-all
              text-lg
              font-bold
              mb-10
            "
          >

            {loading
              ? 'Analyzing Your Life...'
              : 'Generate AI Analysis'}

          </button>

          <div className="
            whitespace-pre-wrap
            text-xl
            leading-relaxed
            text-slate-200
          ">

            {report || 'Your AI analysis will appear here.'}

          </div>

        </div>

      </div>

    </section>
  )
}
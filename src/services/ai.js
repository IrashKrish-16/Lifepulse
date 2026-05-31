import axios from 'axios'

const API_KEY = import.meta.env.VITE_GROQ_API_KEY

console.log(API_KEY)

export async function generateInsights(data) {

  const prompt = `
  Analyze this person's lifestyle habits.

  Age: ${data.age}
  Screen Time: ${data.screenTime} hours
  Sleep: ${data.sleep} hours
  Study: ${data.study} hours
  Gaming: ${data.gaming} hours
  Music: ${data.music} hours

  Give:
  1. Personality insights
  2. Productivity analysis
  3. Health observations
  4. Future prediction
  5. One brutally honest statement

  Keep it cinematic and emotional.
  `

  const response = await axios.post(
    'https://api.groq.com/openai/v1/chat/completions',
    {
      model: 'llama-3.3-70b-versatile',

      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    },
    {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
    }
  )

  return response.data.choices[0].message.content
}
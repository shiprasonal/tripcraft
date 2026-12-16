import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

const getUrl = () => {
  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite'
  return `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`
}

async function fetchWithRetry(url, options, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    const response = await fetch(url, options)
    if (response.status !== 503 || attempt === retries) {
      return response
    }
    await new Promise((resolve) => setTimeout(resolve, attempt * 2000))
  }
}

function buildPrompt({ destination, startDate, month, days, budget }) {
  return `You are an expert travel planner. Create a ${days}-day trip plan for ${destination} with a ${budget} budget.
The trip starts on ${startDate}, so the traveller will be there in ${month}.

Return ONLY valid JSON in exactly this shape:
{
  "destination": "string",
  "weather": {
    "summary": "One short sentence about the typical weather in ${month}, for example: Hot and humid with occasional showers",
    "temperature": "Typical range in Celsius, for example: 24 to 32 °C",
    "condition": "One of: hot, warm, mild, cool, cold, rainy, snowy"
  },
  "days": [
    {
      "day": 1,
      "title": "string",
      "activities": [
        { "time": "10:00 AM", "name": "string", "note": "string" }
      ]
    }
  ],
  "budgetEstimate": {
    "currency": "INR",
    "items": [
      { "category": "Stay", "amount": 0 },
      { "category": "Food", "amount": 0 },
      { "category": "Local transport", "amount": 0 },
      { "category": "Activities", "amount": 0 }
    ],
    "note": "One short sentence about what this estimate assumes"
  },
  "phrases": {
    "language": "Name of the main local language, for example: Konkani",
    "items": [
      { "english": "Hello", "local": "The phrase in the local language", "pronunciation": "Pronunciation written in English letters" }
    ]
  },
  "packingList": [
    { "id": 1, "name": "string" }
  ],
  "localRules": [
    { "category": "string", "tip": "string" }
  ]
}

Rules:
- Exactly ${days} items in "days", with 3 to 4 activities per day.
- Plan activities that suit the ${month} weather and any season-specific closures, festivals or events around ${startDate}.
- "budgetEstimate": give a realistic total in Indian Rupees (INR) for ONE person for the whole ${days}-day trip, matching the ${budget} budget level. Each "amount" must be a plain whole number with no symbols or commas. Do NOT include travel to or from ${destination} (flights, trains), only costs at the destination. The "note" must say these are rough estimates for one person.
- "phrases": pick the main language a traveller will actually hear and use in ${destination}. Give 6 to 8 items covering: Hello, Thank you, Please, Excuse me or Sorry, How much is this?, Where is the toilet?, Help!, and Yes or No. Only include phrases you are confident are correct. The "local" text may use the native script, and "pronunciation" must always be written in plain English letters so a traveller can read it aloud.
- "packingList" must have 8 to 10 items, with ids starting from 1. Choose items that match the ${month} weather at ${destination} (for example raincoat and umbrella for monsoon, thermals and woollens for cold, sunscreen and light cotton for heat). Also include essential documents and chargers.
- "localRules" must have 5 to 7 items. Cover the most important things a traveller must know before visiting ${destination}. Use these categories where they apply: "Laws and customs", "Dress code", "Permits and documents", "Safety", "Scams to avoid", "Money and payments", "Emergency". Give only facts you are confident about, and do not invent permit names or phone numbers. If you are not sure about a number, give the general local emergency number for that country instead.
- Write everything in English, except the "local" text inside "phrases".`
}

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'TripCraft server is running' })
})

app.post('/api/plan', async (req, res) => {
  try {
    const { destination, startDate, month, days, budget } = req.body

    if (!destination || !days) {
      return res.status(400).json({ error: 'destination and days are required' })
    }

    const prompt = buildPrompt({
      destination,
      startDate: startDate || 'an upcoming date',
      month: month || 'the travel season',
      days,
      budget,
    })

    const response = await fetchWithRetry(getUrl(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': process.env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' },
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      return res.status(response.status).json({ error: data })
    }

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text
    const plan = JSON.parse(text)
    res.json(plan)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
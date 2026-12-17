# ✈️ TripCraft

An AI-powered trip planner built with React, Tailwind CSS and the Gemini API. Users enter a destination, start date, number of days and budget, and TripCraft builds a complete plan: a day-by-day itinerary, a weather-based packing list, a budget estimate, local rules and useful phrases.

**Live demo:** [tripcraft-ai-drab.vercel.app](https://tripcraft-ai-drab.vercel.app/)

> The backend runs on a free Render instance, so the first request after a period of inactivity can take 30 to 60 seconds while it wakes up.

## ✨ Features

- AI-generated day-wise itinerary shown as a clean timeline.
- Weather-aware packing list: the start date decides the month, so the list changes with the season (raincoat for monsoon, thermals for cold).
- Weather summary with the expected temperature range for the travel month.
- Estimated budget split into stay, food, local transport and activities, in INR.
- Local rules and essentials: laws and customs, dress code, permits, safety tips and scams to avoid.
- Useful local phrases with pronunciation written in English letters.
- Packing checklist with a progress bar, and ticked items are saved.
- My trips: save up to 10 trips and switch between them.
- Copy the whole trip as text, or print it and save it as a PDF.
- Loading skeleton, friendly error messages and a responsive layout for phones and desktops.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React + Vite | Component-based UI and fast development setup |
| Tailwind CSS | Responsive styling and layout |
| Node.js + Express | Small backend that keeps the API key secret |
| Gemini API | Generates the trip plan as structured JSON |
| localStorage | Saves trips and packing progress in the browser |
| ESLint + Git | Code quality and version control |

## 🔐 How It Works

The browser never talks to the AI directly. It sends the trip details to an Express server, and the server calls the Gemini API using a secret key stored in an environment variable. This keeps the API key out of the frontend code. The server also retries automatically when the AI is temporarily busy.

## 📁 Project Structure

```
tripcraft/
├── server/
│   └── index.js          # Express server and Gemini prompt
├── src/
│   ├── components/       # Timeline, BudgetCard, PackingList, WeatherCard, ...
│   ├── utils/            # API call, storage helpers, trip text builder
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## 🚀 Installation

1. Clone the repository:

```bash
git clone https://github.com/shiprasonal/tripcraft.git
cd tripcraft
npm install
```

2. Get a free Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey).

3. Create a `.env` file in the project root:

```
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
```

`GEMINI_MODEL` is optional. Model names change over time, so check the Gemini API documentation if you see a "model not found" error.

4. Start the backend and the frontend in two separate terminals:

```bash
npm run server
```

```bash
npm run dev
```

5. Open `http://localhost:5173` in your browser.

## 🔎 How to Use

1. Type a destination, for example Goa or Manali.
2. Pick a start date, the number of days and your budget.
3. Click **Plan my trip** and wait a few seconds for the AI.
4. Explore the weather, timeline, budget, packing list, local rules and phrases.
5. Use **Copy trip** or **Print / Save as PDF** to share the plan.

## ⚠️ Notes

- Plans, budgets, rules and phrases are AI-generated guidance. Please verify details with official sources before you travel.
- Budget estimates are rough, for one person, and do not include travel to and from the destination.
- Never commit your `.env` file. It is listed in `.gitignore`.

## 💡 What I Learned

- Building a small Express backend so the API key never reaches the browser.
- Writing prompts that make an AI return structured JSON, and handling busy or failed responses with retries.
- Managing state in React and saving data with localStorage.
- Designing a responsive UI with Tailwind CSS, including loading skeletons and print styles.
- Using Git and GitHub, including keeping secrets out of a repository with `.gitignore`.

## 👩‍💻 Author

Shipra Sonal

[GitHub](https://github.com/shiprasonal) · [LinkedIn](https://www.linkedin.com/in/shipra-sonal-554a50258)

⭐ If you find this project interesting, feel free to explore the repository!
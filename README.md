# TripCraft ✈️

An AI-powered trip planner. Enter a destination, start date, number of days and budget, and TripCraft builds a complete plan: a day-by-day itinerary, weather-based packing list, budget estimate, local rules and useful phrases.

**Live demo:** coming soon

## Features

- **AI itinerary:** a day-wise timeline of activities, generated with the Gemini API
- **Weather-aware packing list:** the start date decides the month, and the packing list matches the expected weather (for example, raincoat for monsoon, thermals for cold)
- **Weather summary:** expected temperature range and conditions for the travel month
- **Budget estimate:** rough cost split for stay, food, local transport and activities, in INR
- **Local rules and essentials:** laws and customs, dress code, permits, safety tips and scams to avoid
- **Useful local phrases:** key phrases in the local language with pronunciation
- **Packing checklist:** tick items off, with a progress bar and saved state
- **My trips:** save up to 10 trips and switch between them
- **Share:** copy the whole trip as text, or print it and save it as a PDF
- **Responsive design:** works on phones, tablets and desktops

## Tech stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express
- **AI:** Google Gemini API
- **Storage:** browser localStorage
- **Tooling:** ESLint, Git

## How it works

The browser never talks to the AI directly. It sends the trip details to a small Express server, and the server calls the Gemini API with a secret key stored in an environment variable. This keeps the API key out of the frontend code. The server also retries automatically when the AI is temporarily busy.

## Getting started

### Prerequisites

- Node.js 18 or higher
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

### Installation

```bash
git clone <your-repository-url>
cd tripcraft
npm install
```

### Environment variables

Create a `.env` file in the project root:

```
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
```

`GEMINI_MODEL` is optional. Model names change over time, so check the Gemini API documentation if you get a "model not found" error.

### Run the app

Start the backend and the frontend in two separate terminals:

```bash
npm run server
```

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Project structure

```
tripcraft/
├── server/
│   └── index.js          # Express server and Gemini prompt
├── src/
│   ├── components/       # UI cards: Timeline, BudgetCard, PackingList, ...
│   ├── utils/            # API call, storage helpers, trip text builder
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## Notes

- Trip plans, budgets, rules and phrases are AI-generated. They are meant as guidance, so please verify details with official sources before you travel.
- Budget estimates are rough, for one person, and do not include travel to and from the destination.
- Never commit your `.env` file. It is listed in `.gitignore`.
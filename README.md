# AI-Powered Product Recommendation System

An AI-driven product recommendation web application built with React, Node.js, Express, and the Gemini API. This project demonstrates a clean, production-ready architecture designed for an AI Engineer / Frontend Engineer assessment.

## Architecture

The application follows a standard full-stack architecture ensuring security and separation of concerns:

- **Frontend (React + Vite)**: A minimal, professional UI that allows users to type natural language preferences.
- **Backend (Node.js + Express)**: A secure intermediary server that receives frontend requests, constructs the AI prompt, calls the Gemini API, and parses the response.
- **Gemini AI**: Acts strictly as a recommendation engine via a carefully designed prompt, returning structured JSON based solely on the provided product catalog.

*Security Note: The Gemini API key is securely held on the backend. The frontend only communicates with the backend, preventing any exposure of secrets.*

## Features
- **Natural Language Search**: Users can describe what they want in plain English (e.g., "A cheap phone with a good camera").
- **AI-Powered Recommendations**: Uses Gemini to intelligently match user preferences against the local catalog.
- **Strict Output Formatting**: Prompt engineering ensures Gemini strictly returns JSON with product IDs, and never hallucinates fake products.
- **Responsive UI**: A professional and minimal design that highlights recommended items visually.
- **Error Handling**: Graceful degradation with clear error messages for network or API failures.

## Folder Structure

```
product-recommender/
├── backend/
│   ├── data/
│   │   └── products.js       # Product dataset
│   ├── routes/
│   │   └── recommend.js      # Express recommendation route
│   ├── services/
│   │   └── geminiService.js  # Gemini API integration
│   ├── utils/
│   │   └── promptBuilder.js  # AI prompt construction
│   ├── .env.example          # Environment variables template
│   └── server.js             # Express server entry point
├── frontend/
│   ├── src/
│   │   ├── components/       # React UI Components
│   │   ├── data/             # Frontend product mirror
│   │   ├── services/         # Axios API client
│   │   ├── App.jsx           # Main application state
│   │   └── index.css         # Global styles
│   └── .env                  # Frontend env variables
└── README.md
```

## Installation

### Prerequisites
- Node.js (v18+)
- A Google Gemini API Key

### 1. Setup the Backend
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory based on `.env.example`:
```
PORT=5000
GEMINI_API_KEY=your_actual_gemini_api_key
```

### 2. Setup the Frontend
```bash
cd ../frontend
npm install
```
Create a `.env` file in the `frontend` directory:
```
VITE_API_URL=http://localhost:5000
```

## Running the Application

1. **Start the backend server:**
```bash
cd backend
npm run start # or node server.js
```
The backend will run on `http://localhost:5000`.

2. **Start the frontend development server:**
```bash
cd frontend
npm run dev
```
The frontend will typically run on `http://localhost:5173`.

## Deployment Instructions

### Backend (Render / Railway)
1. Push the repository to GitHub.
2. Connect your GitHub account to Render or Railway.
3. Select the `backend` folder as the root directory (or configure the build command as `cd backend && npm install`).
4. Set the Start Command to `node server.js`.
5. Add the `GEMINI_API_KEY` to the Environment Variables in the platform dashboard.

### Frontend (Vercel)
1. Connect the repository to Vercel.
2. Select the `frontend` folder as the Root Directory.
3. Vercel will automatically detect the Vite framework.
4. Add the `VITE_API_URL` environment variable pointing to your deployed backend URL.
5. Deploy.

## Future Improvements
- **Dynamic Catalog**: Connect the backend to a real database (MongoDB, PostgreSQL) instead of static files.
- **Vector Search**: Use embeddings and a vector database for pre-filtering large catalogs before sending them to the LLM to reduce context window size.
- **Pagination**: Implement pagination for larger catalogs on the frontend.
- **Conversational UI**: Allow follow-up questions to refine recommendations further.

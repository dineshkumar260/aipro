# AI Interview Practice Portal

A full-stack modern web application designed for students preparing for placements. It features resume parsing, AI-generated interview questions, voice-to-text answers, and AI-driven performance evaluation.

## Features

- **Authentication**: JWT-based secure login and registration.
- **Resume Upload**: Upload a PDF resume to automatically extract technical skills.
- **AI Interview Module**: Generates technical and HR questions based on extracted skills.
- **Voice Answers**: Practice speaking naturally using the built-in Web Speech API integration.
- **AI Evaluation**: Get an instant score out of 10 and detailed feedback on your answers.
- **Dashboard**: Track your progress over time with visual analytics (Chart.js) and history.

## Technology Stack

- **Frontend**: React.js (Vite), Tailwind CSS, Lucide React (Icons), Chart.js
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **AI / Services**: OpenAI API (for generation and evaluation), `pdf-parse` (for text extraction), Web Speech API (Browser native)

## Setup Instructions

### 1. Prerequisites
- Node.js (v16 or higher)
- MongoDB running locally or a MongoDB Atlas URI
- OpenAI API Key (Optional but required for real AI evaluation)

### 2. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` folder and add the following variables:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/ai-interview-portal
   JWT_SECRET=your_super_secret_key
   OPENAI_API_KEY=your_openai_api_key_here
   ```
4. Start the backend server:
   ```bash
   npm run dev
   # or
   npx nodemon index.js
   ```

### 3. Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

## Usage Notes
- Make sure your browser supports the Web Speech API (Chrome, Edge, Safari usually do) and allow microphone permissions when prompted during an interview.
- The default setup includes mock AI responses if no OpenAI key is provided, allowing you to test the UI and flow.

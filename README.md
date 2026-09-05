# Alinea AI

> Turn YouTube videos into polished blog posts using AI.

Alinea is a full-stack web application that takes a YouTube video URL, extracts its transcript, and uses AI to generate publish-ready blog posts — in seconds.

---

## What It Does

- Paste any YouTube video URL
- Choose how many blog posts to generate (1–5)
- Choose the length (300–500, 500–800, or 800–1000 words)
- AI generates unique, polished blog posts from the video's transcript
- All generated blogs are saved to your account and viewable anytime

---

## Tech Stack

**Frontend**
- React (Vite)
- React Router for navigation
- Axios for API requests
- Inline styles with separate style files

**Backend**
- Python + Flask
- JWT authentication
- bcrypt for password hashing
- youtube-transcript-api for transcript extraction
- MongoDB (via PyMongo) for data storage

---

## Project Structure

```
Alinea/
├── backend/
│   ├── index.py              # main Flask server
│   ├── utils/
│   │   ├── db.py             # MongoDB connection
│   │   ├── auth.py           # JWT token decorator
│   │   ├── ai_transcripts.py # YouTube transcript fetching
│   │   └── blogs.py          # AI blog generation
│   ├── .env                  # environment variables (never commit)
│   └── requirements.txt
│
└── frontend/
    ├── public/
    │   └── favicon.png
    ├── src/
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── Dashboard.jsx
    │   │   └── BlogViewer.jsx
    │   ├── styles/           # all inline style objects
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── utils/
    │   │   └── axios-client.js
    │   ├── components/
    │   │   └── ProtectedRoute.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    └── index.html
```

---

## API Routes

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/signup` | No | Create a new account |
| POST | `/login` | No | Login and receive JWT token |
| POST | `/blogs` | Yes | Generate blog posts from YouTube URL |
| GET | `/blogs` | Yes | Fetch all blogs for logged-in user |

---

## Setup

### 1. Clone the repo

```bash
git clone https://github.com/pearlalmeida17/Alinea.git
cd Alinea
```

### 2. Backend

```bash
cd backend
pip install -r requirements.txt
```

Create a `.env` file:
```
SECRET_KEY=your_secret_key
MONGO_URI=your_mongodb_connection_string
```

Run the server:
```bash
python index.py
```

Backend runs on `http://127.0.0.1:5000`

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

---

## Pages

| Route | Page | Protected |
|-------|------|-----------|
| `/` | Home / Landing | No |
| `/login` | Login | No |
| `/signup` | Sign Up | No |
| `/dashboard` | Generate Blogs | Yes |
| `/blogs` | View My Blogs | Yes |

---

## Notes

- Users stay logged in automatically via localStorage (JWT token persisted)
- YouTube transcript fetching may be blocked by IP in some regions — see [working around IP bans](https://github.com/jdepoix/youtube-transcript-api?tab=readme-ov-file#working-around-ip-bans-requestblocked-or-ipblocked-exception)
- Blog generation requires a valid YouTube video that has captions/transcripts enabled

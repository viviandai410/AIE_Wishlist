# 🎅 Santa's Magical Wish List

A festive full-stack application where users can create their Christmas wish list and chat with Santa (powered by AI). Built with Next.js and FastAPI.

![Santa's Magical Wish List](frontend-wish-list/public/images/cool-santa.png)

## ✨ Features

### 🎄 Wish List
- **Add Christmas wishes** to your personal enchanted scroll
- **Santa's verdict** - Each wish gets a random "NICE" or "NAUGHTY" verdict
- **Christmas Spirit Meter** - Watch your spirit grow as you add more wishes
- **Unlockable themes** - Unlock magical themes (Snow, Aurora, Gingerbread) as your spirit meter fills up
- **Animated snowfall** background effect

### 💬 Chat with Santa
- **AI-powered Santa chat** using OpenAI's GPT-4o-mini
- Santa responds as St. Nicholas (Mikuláš) with a jolly, warm personality
- Real-time conversation with typing indicators

## 🏗️ Project Structure

```
AIE_Wishlist/
├── frontend-wish-list/     # Next.js 16 frontend
│   ├── app/                # App router pages
│   ├── components/         # React components
│   │   ├── ui/            # Shadcn UI components
│   │   ├── santa-chat.tsx # Chat with Santa component
│   │   ├── scroll-parchment.tsx
│   │   └── snowflakes.tsx
│   └── public/            # Static assets
│
└── backend-wish-list/      # FastAPI backend
    └── api/
        └── index.py       # API endpoints
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ (for frontend)
- **Python** 3.9+ (for backend)
- **OpenAI API Key** (for Santa chat feature)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend-wish-list
   ```

2. Create a virtual environment and install dependencies:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

3. Create a `.env` file with your OpenAI API key:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. Start the backend server:
   ```bash
   uvicorn api.index:app --reload --port 8000
   ```

   The API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend-wish-list
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file with the backend URL:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```
   
   For production, use your deployed backend URL:
   ```env
   NEXT_PUBLIC_API_URL=https://your-backend-url.vercel.app
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:3000`

## 🌐 Deployment

### Backend (Vercel)

The backend is configured for Vercel deployment with `vercel.json`:

1. Deploy to Vercel
2. Add `OPENAI_API_KEY` to your Vercel environment variables

### Frontend (Vercel)

1. Deploy to Vercel
2. Add `NEXT_PUBLIC_API_URL` environment variable pointing to your deployed backend

## 🔌 API Endpoints

### `GET /`
Health check endpoint.

**Response:**
```json
{ "status": "ok" }
```

### `POST /api/chat`
Send a message to Santa.

**Request:**
```json
{ "message": "Have I been good this year?" }
```

**Response:**
```json
{ "reply": "Ho ho ho! Let me check my list..." }
```

## 🛠️ Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **Tailwind CSS 4** - Styling
- **Shadcn/ui** - UI component library
- **Lucide React** - Icons
- **TypeScript** - Type safety

### Backend
- **FastAPI** - Python web framework
- **OpenAI API** - GPT-4o-mini for Santa chat
- **Pydantic** - Data validation
- **Python-dotenv** - Environment variable management

## 📝 Environment Variables

### Backend (`backend-wish-list/.env`)
| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes |

### Frontend (`frontend-wish-list/.env.local`)
| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | Yes |

## 🎨 Themes

Unlock magical themes by adding wishes and increasing your Christmas Spirit:

| Theme | Unlock At | Description |
|-------|-----------|-------------|
| 🎄 Classic | 0% | Default festive theme |
| ❄️ Snow | 20% | Winter wonderland |
| 🌊 Aurora | 60% | Northern lights |
| 🍪 Gingerbread | 100% | Sweet holiday treats |

## 📄 License

This project is for educational purposes as part of the AI Engineering course.

---

**Ho ho ho! Merry Christmas! 🎄🎅✨**


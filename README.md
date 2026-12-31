# AI Website Builder

Describe a website in a sentence, let AI build it, then refine it by chatting. Built with the MERN stack and the Gemini API.

**Live demo:** https://ai-agent-website-builder-ten.vercel.app/
The backend runs on a free server, so the first request after a break can take about a minute.

## Features

- Register and log in with JWT authentication
- Generate a single-page website (HTML, CSS, JavaScript) from a prompt
- Edit by chatting, with undo for the last 10 changes
- Desktop, tablet and mobile preview
- View, copy and download the code
- Publish a website and share its link
- Templates, rename and search
- Admin panel to block or delete users
- Light and dark mode, rate limiting and sandboxed previews

## Tech stack

| Part | Technology |
|---|---|
| Frontend | React, Vite, Tailwind CSS, React Router, Axios |
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| AI | Google Gemini API |
| Hosting | Vercel (frontend), Render (backend) |

## Run locally

```bash
git clone https://github.com/Tanushri24/ai-agent-website-builder.git
cd ai-agent-website-builder
```

Create `server/.env`:

```dotenv
PORT=8000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=a_long_random_string
GEMINI_API_KEY=your_gemini_key
GEMINI_MODEL=gemini-3.8-flash
```

Start the backend:

```bash
cd server
npm install
npm run dev
```

In a second terminal, start the frontend:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173.

## Author

Tanushri Mishra ([@Tanushri24](https://github.com/Tanushri24))

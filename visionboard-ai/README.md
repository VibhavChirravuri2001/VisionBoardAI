# VisionBoard.ai

React + FastAPI app that turns text prompts into image mood boards.

## Run

Terminal 1:
```bash
cd server
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Terminal 2:
```bash
cd client
npm install
npm run dev
```

Open http://localhost:5174

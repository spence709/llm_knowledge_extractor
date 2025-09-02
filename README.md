# 📘 LLM Knowledge Extractor

A small prototype that takes in unstructured text, generates a summary, extracts structured metadata, and stores results for search and filtering.
This project demonstrates how to integrate an **LLM (OpenAI)** with **keyword extraction (NLP)**, a **lightweight database (SQLite)**, and a **minimal web UI (React)**.

---

## ✨ Features

- Accepts unstructured text (paste into textbox).
- Uses OpenAI LLM to:

  - Generate a **1–2 sentence summary**.
  - Extract structured metadata: `title`, `topics`, and `sentiment`.

- Extracts top 3 **keywords** via simple NLP (non-LLM).
- Stores results in **SQLite**.
- Exposes:

  - `POST /analyze` → analyze new text.
  - `GET /search?keyword=foo&sentiment=positive` → search stored analyses.

- Frontend:

  - Text input + **Analyze** button.
  - Displays results (summary, metadata, keywords).
  - Simple **search bar** for filtering.

- Includes **tests** (Jest + Supertest).
- **Dockerized** (backend + frontend with docker-compose).

---

## 🛠️ Tech Stack

- **Backend**: Node.js, Express, SQLite
- **Frontend**: React (Vite)
- **LLM**: OpenAI API
- **Testing**: Jest, Supertest
- **Containerization**: Docker + Docker Compose

---

## 📂 Project Structure

```
llm-knowledge-extractor/
├── backend/              # Express + SQLite API
│   ├── src/
│   │   ├── app.js        # Express routes
│   │   ├── db.js         # SQLite init
│   │   ├── services.js   # OpenAI + NLP
│   │   ├── utils.js      # keyword extraction
│   │   └── tests/
│   │       └── api.test.js
│   ├── package.json
│   ├── Dockerfile
│   └── index.js
├── frontend/             # React UI
│   ├── src/
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   ├── vite.config.js
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## ⚡ Setup & Run

### 1. Clone repo

```bash
git clone <repo>
cd llm-knowledge-extractor
```

### 2. Environment

Set your OpenAI key:

```bash
export OPENAI_API_KEY=your_key
```

### 3. Run Locally

#### Backend

```bash
cd backend
npm install
npm run start
```

Backend runs at: [http://localhost:8000](http://localhost:8000)

#### Frontend

```bash
cd ../frontend
npm install
npm run dev
```

Frontend runs at: [http://localhost:3000](http://localhost:3000)

---

### 4. Run with Docker

```bash
docker-compose up --build
```

- Backend → `http://localhost:8000`
- Frontend → `http://localhost:3000`

---

## 📡 API Endpoints

### `POST /analyze`

Analyze unstructured text.

```json
{
  "text": "OpenAI builds AI models. They are very popular."
}
```

**Response**

```json
{
  "id": 1,
  "summary": "OpenAI builds AI models that are widely used.",
  "title": "N/A",
  "topics": ["AI", "technology", "innovation"],
  "sentiment": "positive",
  "keywords": ["openai", "models", "popular"]
}
```

---

### `GET /search`

Search stored analyses by keyword and/or sentiment.
Example:

```
/search?keyword=ai&sentiment=positive
```

**Response**

```json
[
  {
    "id": 1,
    "text": "OpenAI builds AI models. They are very popular.",
    "summary": "OpenAI builds AI models that are widely used.",
    "title": "N/A",
    "topics": "AI,technology,innovation",
    "sentiment": "positive",
    "keywords": "openai,models,popular"
  }
]
```

---

## 💻 Frontend Usage

- Visit [http://localhost:3000](http://localhost:3000).
- Paste text into textbox → click **Analyze**.
- View summary + metadata instantly.
- Search past analyses by keyword.

---

## ✅ Tests

Backend tests use **Jest** + **Supertest**.

Run tests:

```bash
cd backend
npm test
```

---

## 🎯 Design Choices

1. **Express.js** → simple, well-understood backend framework for APIs.
2. **SQLite** → lightweight, file-based DB for easy persistence.
3. **OpenAI API** → handles summarization/metadata; prompt enforces JSON output.
4. **Keyword extraction via regex & frequency count** → ensures part of the pipeline is non-LLM.
5. **React + Vite frontend** → minimal UI for usability & quick iteration.
6. **Dockerized** → easy deployment of backend + frontend.
7. **Tests included** → confirm core API works as expected.

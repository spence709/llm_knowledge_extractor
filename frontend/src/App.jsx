import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [searchResults, setSearchResults] = useState([]);

  const analyze = async () => {
    const res = await fetch(`${API_URL}/api/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    const data = await res.json();
    setResult(data);
  };

  const search = async (query) => {
    const res = await fetch(`${API_URL}/api/search?keyword=${query}`);
    const data = await res.json();
    setSearchResults(data);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>LLM Knowledge Extractor</h1>
      <textarea
        rows={6}
        cols={60}
        placeholder="Paste text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <br />
      <button onClick={analyze}>Analyze</button>

      {result && (
        <div style={{ marginTop: "1rem" }}>
          <h2>Result</h2>
          <p>
            <strong>Summary:</strong> {result.summary}
          </p>
          <p>
            <strong>Title:</strong> {result.title}
          </p>
          <p>
            <strong>Topics:</strong> {result.topics?.join(", ")}
          </p>
          <p>
            <strong>Sentiment:</strong> {result.sentiment}
          </p>
          <p>
            <strong>Keywords:</strong> {result.keywords?.join(", ")}
          </p>
        </div>
      )}

      <div style={{ marginTop: "2rem" }}>
        <h2>Search</h2>
        <input
          type="text"
          placeholder="Search by keyword..."
          onKeyDown={(e) => e.key === "Enter" && search(e.target.value)}
        />
        <ul>
          {searchResults.map((r) => (
            <li key={r.id}>
              <strong>{r.title}</strong> – {r.summary}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;

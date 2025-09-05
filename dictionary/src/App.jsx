import React, { useState } from "react";

function App() {
  const [word, setWord] = useState("");
  const [meaning, setMeaning] = useState(null);
  const [error, setError] = useState("");

  const searchWord = async () => {
    if (!word) return;

    try {
      setError("");
      setMeaning(null);

      const response = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
      );

      if (!response.ok) {
        throw new Error("Word not found");
      }

      const data = await response.json();
      setMeaning(data[0].meanings[0].definitions[0].definition);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h1>📖 React Dictionary App</h1>

      <input
        type="text"
        placeholder="Enter a word"
        value={word}
        onChange={(e) => setWord(e.target.value)}
        style={{ padding: "10px", width: "250px", marginRight: "10px" }}
      />

      <button
        onClick={searchWord}
        style={{
          padding: "10px 20px",
          backgroundColor: "blue",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Search
      </button>

      <div style={{ marginTop: "20px" }}>
        {meaning && <p><strong>Meaning:</strong> {meaning}</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    </div>
  );
}

export default App;
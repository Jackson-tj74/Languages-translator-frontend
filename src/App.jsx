import { useState } from "react";

function App() {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [targetedLanguage, setTargetedLanguage] = useState("French");
  const [loading, setLoading] = useState(false);

  const languages = [
    "French",
    "English",
    "Kinyarwanda",
    "Kiswahili",
    "Danish",
    "Chinese",
    "German",
  ];

  const handleTranslateText = async () => {
    if (!inputText.trim()) {
      alert("Please enter text to translate");
      return;
    }

    setLoading(true);
    setTranslatedText(""); 

    try {
      const response = await fetch("http://localhost:3000/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText, language: targetedLanguage }),
      });

      const data = await response.json();
      setTranslatedText(data.translation || "No translation returned");
    } catch (error) {
      console.error("Translation error:", error);
      setTranslatedText("Error translating text");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        marginTop: "5%",
        border: "1px solid #ddd",
        borderRadius: "8px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        maxWidth: "600px",
        marginLeft: "auto",
        marginRight: "auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#333" }}>Translate App</h1>

      <label htmlFor="textInput" style={{ display: "block", marginTop: "10px" }}>
        Enter text:
      </label>
      <textarea
        id="textInput"
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "4px",
          border: "1px solid #ccc",
          marginTop: "5px",
          fontSize: "16px",
          resize: "vertical",
        }}
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        rows={6}
        placeholder="Enter text to translate..."
      />

      <label htmlFor="languageSelect" style={{ display: "block", marginTop: "10px" }}>
        Choose language:
      </label>
      <select
        id="languageSelect"
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "4px",
          border: "1px solid #ccc",
          marginTop: "5px",
          fontSize: "16px",
        }}
        value={targetedLanguage}
        onChange={(e) => setTargetedLanguage(e.target.value)}
      >
        {languages.map((lang) => (
          <option key={lang} value={lang}>
            {lang}
          </option>
        ))}
      </select>

      <button
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "4px",
          backgroundColor: "#007BFF",
          color: "#fff",
          marginTop: "15px",
          fontSize: "16px",
          border: "none",
          cursor: loading ? "not-allowed" : "pointer",
        }}
        onClick={handleTranslateText}
        disabled={loading}
      >
        {loading ? "Translating..." : "Translate"}
      </button>

      <h2 style={{ color: "#333", marginTop: "20px" }}>Translated Text</h2>
      <p
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "4px",
          backgroundColor: "#f9f9f9",
          border: "1px solid #ccc",
          minHeight: "50px",
          whiteSpace: "pre-wrap",
        }}
      >
        {translatedText}
      </p>
    </div>
  );
}

export default App;
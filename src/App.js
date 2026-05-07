import { useState } from "react";

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "YOUR_GROQ_API_KEY_HERE";;

  async function askGroq() {
    if (!question.trim()) return;
    setLoading(true);
    setAnswer("");

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "user", content: question }]
      }),
    });

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content || "No reply found, try again.";
    setAnswer(reply);
    setLoading(false);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      askGroq();
    }
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Arial, sans-serif",
      padding: "20px"
    }}>
      <div style={{
        background: "white",
        borderRadius: "16px",
        padding: "40px",
        width: "100%",
        maxWidth: "650px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.3)"
      }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <div style={{ fontSize: "40px", marginBottom: "10px" }}>🤖</div>
          <h1 style={{ margin: 0, fontSize: "26px", color: "#1a1a2e" }}>AI Chatbot</h1>
        </div>

        {/* Input */}
        <textarea
          rows={4}
          style={{
            width: "100%",
            padding: "14px",
            fontSize: "15px",
            border: "2px solid #e0e0e0",
            borderRadius: "10px",
            resize: "none",
            outline: "none",
            boxSizing: "border-box",
            fontFamily: "Arial",
            transition: "border 0.2s"
          }}
          placeholder="Ask your questions..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={e => e.target.style.border = "2px solid #667eea"}
          onBlur={e => e.target.style.border = "2px solid #e0e0e0"}
        />

        {/* Button */}
        <button
          onClick={askGroq}
          disabled={loading}
          style={{
            marginTop: "14px",
            width: "100%",
            padding: "14px",
            fontSize: "16px",
            fontWeight: "bold",
            background: loading ? "#aaa" : "linear-gradient(135deg, #667eea, #764ba2)",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "⏳ Thinking..." : "Ask 🚀"}
        </button>

        {/* Answer */}
        {answer && (
          <div style={{
            marginTop: "24px",
            padding: "20px",
            background: "#f7f8ff",
            borderRadius: "10px",
            borderLeft: "4px solid #667eea"
          }}>
            <p style={{ margin: "0 0 8px", fontWeight: "bold", color: "#667eea" }}>🤖 Jawab:</p>
            <p style={{ margin: 0, color: "#333", lineHeight: "1.7", whiteSpace: "pre-wrap" }}>
              {answer}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
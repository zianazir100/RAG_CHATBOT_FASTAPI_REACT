import { useState } from "react";

function ChatWindow({sessionId, filename}) {

  const [messages, setMessages] = useState([]); // NEW: [{role: "user"|"ai", content: "..."}]
  const [input, setInput] = useState("");       // NEW: text box contents
  const [sending, setSending] = useState(false); // NEW


  // NEW
  async function sendMessage(event) {
    event.preventDefault();          // stop the form from reloading the page
    const question = input.trim();
    if (!question || sending) return;

    // Show the user's message immediately, before the answer arrives
    setMessages((prev) => [...prev, { role: "user", content: question }]);
    setInput("");
    setSending(true);

    try {
      const res = await fetch("/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" }, // JSON this time, so we DO set it
        body: JSON.stringify({ session_id: sessionId, message: question }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Request failed");

      setMessages((prev) => [...prev, { role: "ai", content: data.answer }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: "error", content: err.message }]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div style={{ padding: 24, maxWidth: 700 }}>
      {sessionId && (
        <>
          <p>Chatting about: <b>{filename}</b></p>

          <div >
            {messages.map((m, i) => (
              <p key={i} style={{ color: m.role === "error" ? "red" : "white" }}>
                <b>{m.role === "user" ? "You" : "AI"}:</b> {m.content}
              </p>
            ))}
            {sending && <p><i>Thinking…</i></p>}
          </div>

          <form onSubmit={sendMessage}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about the document…"
              style={{ width: "80%" }}
            />
            <button type="submit" disabled={sending}>Send</button>
          </form>
        </>
      )}
    </div>
  );
}

export default ChatWindow;
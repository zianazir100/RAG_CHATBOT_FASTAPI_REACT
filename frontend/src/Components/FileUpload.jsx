import { useState } from "react";
import ChatWindow from "./ChatWindow";

function FileUpload() {
  const [sessionId, setSessionId] = useState(null); // null = nothing uploaded yet
  const [filename, setFilename] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleUpload(event) {
    const file = event.target.files[0];  // the file the user picked
    if (!file) return;                   // they clicked Cancel

    // Files can't go in JSON. FormData builds the same "multipart/form-data"
    // request that /docs sent when you used the Choose File button.
    const form = new FormData();
    form.append("file", file);           // "file" must match the parameter name in FastAPI

    setUploading(true);
    setError("");
    try {
      const res = await fetch("/upload", { method: "POST", body: form });
      const data = await res.json();

      if (!res.ok) {                     // 4xx/5xx: FastAPI puts the message in "detail"
        throw new Error(data.detail || "Upload failed");
      }

      setSessionId(data.session_id);
      setFilename(data.filename);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);               // runs whether it worked or failed
    }
  }

  return (
    <div style={{ padding: 24 }}>
      <h1>Document Chat</h1>

      <input type="file" accept=".pdf" onChange={handleUpload} disabled={uploading} />

      {uploading && <p>Hold on!! We are Uploading and indexing your file</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {sessionId && (
        <p>
          Uplaoded File Name: <b>{filename}</b>
        </p>
      )}

      <ChatWindow filename={filename} sessionId={sessionId}/>
    </div>
  );
}

export default FileUpload;
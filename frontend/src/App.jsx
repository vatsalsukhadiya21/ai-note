import { useState, useEffect } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [notes, setNotes] = useState([]);

  const saveNote = async () => {
    await fetch("http://localhost:3000/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        content: message,
      }),
    });

    fetchNotes();

    setMessage("");
  };

  const fetchNotes = async () => {
    const response = await fetch("http://localhost:3000/notes");

    const data = await response.json();

    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div>
      <h1>AI Notes Assistant</h1>

      <input
        type="text"
        placeholder="Write note..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={saveNote}>Save Note</button>

      <h2>Saved Notes</h2>

      {notes.map((note) => (
        <p key={note.id}>{note.content}</p>
      ))}
    </div>
  );
}

export default App;
import { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [notes, setNotes] = useState([]);
  const [dark, setDark] = useState(false);

  const addNewInput = () => {
    const newNote = {
      id: Date.now(),
      text: input,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setNotes([...notes, newNote]);
    setInput("");
  };

  const deleteNote = (id) => {
    if (confirm("Are you sure you want to delete the note?")) {
      setNotes(notes.filter((item) => item.id !== id));
    }
  };

  return (
    <>
      <div
        className={`d-flex justify-content-center align-items-center min-vh-100 ${dark ? "bg-dark" : "bg-light"}`}
        data-bs-theme={dark ? "dark" : "light"}
      >
        <div className="container d-flex flex-column rounded-5 p-5 m-3 m-sm-0">
          <div className="d-flex align-items-center flex-column mb-4">
            <h2 className="text-primary text-center mb-3">Notes App</h2>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setDark((prev) => !prev)}
            >
              {dark ? "🌞 Light Mode" : "🌚 Dark Mode"}
            </button>
          </div>

          <div className="d-flex gap-2 flex-column flex-md-row">
            <input
              type="text"
              className="form-control"
              name="note-input"
              id="note-input"
              aria-describedby="helpId"
              placeholder="Enter your note here..."
              value={input}
              onChange={(e) => setInput(e.target.value.trim())}
            />
            <button
              type="button"
              className="btn btn-primary text-nowrap"
              onClick={addNewInput}
              disabled={!input}
            >
              Add New Note
            </button>
          </div>

          <span className="badge rounded-pill text-bg-primary w-25 mx-auto p-2 my-3">
            Notes ({notes.length})
          </span>

          <div className="container justify-content-center p-0">
            <div className="row gap-2">
              {notes.length === 0 ? (
                <p
                  className={`text-center mb-0 ${dark ? "text-white" : "text-dark"}`}
                >
                  No notes yet.
                </p>
              ) : (
                notes.map((item) => (
                  <div key={item.id} className="col">
                    <div
                      className={`card ${dark ? "text-white" : "bg-info text-black"}`}
                    >
                      <div className="card-body d-flex flex-column align-items-center gap-2">
                        <p className="mb-0">{item.text}</p>

                        <p className="mb-0">{item.time}</p>

                        <button
                          type="button"
                          className="btn btn-danger text-nowrap"
                          onClick={() => deleteNote(item.id)}
                        >
                          Delete Note
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

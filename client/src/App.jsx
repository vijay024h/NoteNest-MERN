import { useEffect, useState } from "react";
import { apiRequest } from "./api.js";

function readSavedUser() {
  try {
    return JSON.parse(localStorage.getItem("notenest_user") || "null");
  } catch {
    return null;
  }
}

function App() {
  const [token, setToken] = useState(() => localStorage.getItem("notenest_token") || "");
  const [user, setUser] = useState(readSavedUser);
  const [notes, setNotes] = useState([]);
  const [loadingNotes, setLoadingNotes] = useState(false);
  const [pageError, setPageError] = useState("");

  function logout() {
    localStorage.removeItem("notenest_token");
    localStorage.removeItem("notenest_user");
    setToken("");
    setUser(null);
    setNotes([]);
    setPageError("");
  }

  useEffect(() => {
    if (!token) {
      setNotes([]);
      return undefined;
    }

    let stillHere = true;
    async function fetchNotes() {
      setLoadingNotes(true);
      setPageError("");
      try {
        const data = await apiRequest("/api/notes", { token });
        if (stillHere) setNotes(data.notes);
      } catch (error) {
        if (!stillHere) return;
        setPageError(error.message);
        if (error.status === 401) logout();
      } finally {
        if (stillHere) setLoadingNotes(false);
      }
    }

    fetchNotes();
    return () => {
      stillHere = false;
    };
  }, [token]);

  function handleAuthentication(data) {
    localStorage.setItem("notenest_token", data.token);
    localStorage.setItem("notenest_user", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    setPageError("");
  }

  async function saveNote(noteData, noteId) {
    setPageError("");
    try {
      if (noteId) {
        const data = await apiRequest(`/api/notes/${noteId}`, {
          method: "PUT",
          token,
          body: noteData
        });
        setNotes((current) => current.map((note) => note._id === noteId ? data.note : note));
      } else {
        const data = await apiRequest("/api/notes", {
          method: "POST",
          token,
          body: noteData
        });
        setNotes((current) => [data.note, ...current]);
      }
      return true;
    } catch (error) {
      setPageError(error.message);
      return false;
    }
  }

  async function togglePin(noteId) {
    setPageError("");
    try {
      const data = await apiRequest(`/api/notes/${noteId}/pin`, {
        method: "PATCH",
        token
      });
      setNotes((current) => current.map((note) => note._id === noteId ? data.note : note));
    } catch (error) {
      setPageError(error.message);
    }
  }

  async function deleteNote(noteId) {
    setPageError("");
    try {
      await apiRequest(`/api/notes/${noteId}`, { method: "DELETE", token });
      setNotes((current) => current.filter((note) => note._id !== noteId));
    } catch (error) {
      setPageError(error.message);
    }
  }

  if (!token) {
    return <AuthPage onAuthenticated={handleAuthentication} />;
  }

  return (
    <NotesDashboard
      user={user}
      notes={notes}
      loading={loadingNotes}
      error={pageError}
      onLogout={logout}
      onSave={saveNote}
      onDelete={deleteNote}
      onTogglePin={togglePin}
    />
  );
}

function AuthPage({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);

    try {
      const data = await apiRequest(`/api/auth/${mode}`, {
        method: "POST",
        body: mode === "signup" ? { name, email, password } : { email, password }
      });
      onAuthenticated(data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  function changeMode(nextMode) {
    setMode(nextMode);
    setError("");
  }

  return (
    <main className="auth-shell">
      <section className="auth-intro">
        <div className="brand brand-light"><span className="brand-mark">N</span> NoteNest</div>
        <div className="intro-copy">
          <span className="eyebrow">A LITTLE SPACE FOR BIG IDEAS</span>
          <h1>Keep your thoughts<br />in one place.</h1>
          <p>Capture ideas, organise your day, and find what matters — without the clutter.</p>
          <div className="intro-note">
            <span className="note-spark">✳</span>
            <div><strong>Small thoughts add up.</strong><span>Make room for every idea.</span></div>
          </div>
        </div>
        <span className="intro-footer">YOUR PERSONAL SPACE TO THINK</span>
      </section>

      <section className="auth-panel">
        <div className="auth-card">
          <div className="auth-mobile-brand brand"><span className="brand-mark">N</span> NoteNest</div>
          <span className="eyebrow">WELCOME {mode === "login" ? "BACK" : "ABOARD"}</span>
          <h2>{mode === "login" ? "Sign in to your space" : "Create your account"}</h2>
          <p className="auth-subtitle">{mode === "login" ? "Your notes are right where you left them." : "Start collecting your thoughts in one place."}</p>

          <div className="auth-tabs">
            <button className={mode === "login" ? "active" : ""} onClick={() => changeMode("login")} type="button">Sign in</button>
            <button className={mode === "signup" ? "active" : ""} onClick={() => changeMode("signup")} type="button">Create account</button>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {mode === "signup" && (
              <label>Full name
                <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" autoComplete="name" required />
              </label>
            )}
            <label>Email address
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" autoComplete="email" required />
            </label>
            <label>Password
              <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 6 characters" minLength={6} autoComplete={mode === "login" ? "current-password" : "new-password"} required />
            </label>
            {error && <p className="form-error">{error}</p>}
            <button className="primary-button full-button" disabled={busy} type="submit">
              {busy ? "Please wait..." : mode === "login" ? "Sign in to NoteNest" : "Create my account"}
              <span>→</span>
            </button>
          </form>
          <p className="auth-footnote">Your notes are private to your account.</p>
        </div>
      </section>
    </main>
  );
}

function NotesDashboard({ user, notes, loading, error, onLogout, onSave, onDelete, onTogglePin }) {
  const [search, setSearch] = useState("");
  const [activeSection, setActiveSection] = useState("all");

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [saveError, setSaveError] = useState("");

  const filteredNotes = notes.filter((note) => {
  const text = `${note.title} ${note.content}`.toLowerCase();

  const matchesSearch = text.includes(search.toLowerCase());
  const matchesSection =
    activeSection === "all" || note.pinned;

  return matchesSearch && matchesSection;
});
  const pinnedNotes = filteredNotes.filter((note) => note.pinned);
  const otherNotes = filteredNotes.filter((note) => !note.pinned);

  function openNewNote() {
    setEditingNote(null);
    setSaveError("");
    setEditorOpen(true);
  }

  function openEditNote(note) {
    setEditingNote(note);
    setSaveError("");
    setEditorOpen(true);
  }

  async function handleSave(noteData) {
    const saved = await onSave(noteData, editingNote?._id);
    if (saved) {
      setSaveError("");
      setEditorOpen(false);
    } else {
      setSaveError("The note could not be saved. Check the error message on the dashboard and try again.");
    }
  }

  function confirmDelete(noteId) {
    if (window.confirm("Delete this note? This cannot be undone.")) {
      onDelete(noteId);
    }
  }

  return (
    <main className="dashboard-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">N</span> NoteNest</div>
        <div className="sidebar-section-label">WORKSPACE</div>
        <button
  className={`side-link ${activeSection === "all" ? "selected" : ""}`}
  onClick={() => setActiveSection("all")}
>
  <span>▤</span> All notes
  <span className="side-count">{notes.length}</span>
</button>

<button
  className={`side-link ${activeSection === "pinned" ? "selected" : ""}`}
  onClick={() => setActiveSection("pinned")}
>
  <span>✦</span> Pinned notes
  <span className="side-count">
    {notes.filter((note) => note.pinned).length}
  </span>
</button>
        <div className="sidebar-bottom">
          <div className="user-chip"><div className="avatar">{(user?.name || "U").charAt(0).toUpperCase()}</div><div className="user-details"><strong>{user?.name || "My account"}</strong><span>{user?.email || "Signed in"}</span></div></div>
          <button className="logout-button" onClick={onLogout}>↪ <span>Log out</span></button>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
  Workspace <span>/</span>
  <strong>{activeSection === "all" ? "All notes" : "Pinned notes"}</strong>
</div>
          <div className="topbar-user"><span className="status-dot" /> Your private workspace</div>
        </header>

        <div className="content-wrap">
          <div className="page-heading">
            <span className="eyebrow">YOUR PERSONAL LIBRARY</span>
<h1>
  {activeSection === "all" ? "All notes" : "Pinned notes"}
  <span className="heading-period">.</span>
</h1>
            <button className="primary-button create-button" onClick={openNewNote}><span>＋</span> New note</button>
          </div>

          <div className="toolbar">
            <div className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search your notes..." aria-label="Search notes" /></div>
            <div className="notes-total"><strong>{notes.length}</strong> {notes.length === 1 ? "note" : "notes"}</div>
          </div>

          {error && <div className="notice-error">{error}</div>}

          {loading ? <div className="loading-state">Loading your notes...</div> : (
            <>
              {pinnedNotes.length > 0 && <NoteSection title="PINNED" notes={pinnedNotes} onEdit={openEditNote} onDelete={confirmDelete} onTogglePin={onTogglePin} />}
              {otherNotes.length > 0 && <NoteSection title={pinnedNotes.length ? "ALL NOTES" : "YOUR NOTES"} notes={otherNotes} onEdit={openEditNote} onDelete={confirmDelete} onTogglePin={onTogglePin} />}
              {filteredNotes.length === 0 && (
                <div className="empty-state">
                  <div className="empty-icon">✎</div>
                  <h3>{search ? "No matching notes" : "Your page is still blank."}</h3>
                  <p>{search ? "Try another search term." : "Start with a thought, a reminder, or an idea."}</p>
                  {!search && <button className="text-button" onClick={openNewNote}>Create your first note <span>→</span></button>}
                </div>
              )}
            </>
          )}
          <footer className="dashboard-footer">Made for your thoughts <span>✳</span></footer>
        </div>
      </section>

      {editorOpen && <NoteEditor note={editingNote} saveError={saveError} onClose={() => setEditorOpen(false)} onSave={handleSave} />}
    </main>
  );
}

function NoteSection({ title, notes, onEdit, onDelete, onTogglePin }) {
  return (
    <section className="note-section">
      <div className="section-heading"><span>{title}</span><i>{notes.length}</i></div>
      <div className="notes-grid">
        {notes.map((note, index) => (
          <article className={`note-card note-tone-${index % 4}`} key={note._id}>
            <div className="note-card-top"><span className="note-date">{new Date(note.updatedAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</span><button className={`pin-button ${note.pinned ? "is-pinned" : ""}`} onClick={() => onTogglePin(note._id)} title={note.pinned ? "Unpin note" : "Pin note"}>✦</button></div>
            <button className="note-card-content" onClick={() => onEdit(note)}>
              <h3>{note.title}</h3>
              <p>{note.content || "No additional text."}</p>
            </button>
            <div className="note-card-bottom"><span>NOTE</span><div><button onClick={() => onEdit(note)} aria-label="Edit note">Edit</button><button className="delete-link" onClick={() => onDelete(note._id)} aria-label="Delete note">Delete</button></div></div>
          </article>
        ))}
      </div>
    </section>
  );
}

function NoteEditor({ note, saveError, onClose, onSave }) {
  const [title, setTitle] = useState(note?.title || "");
  const [activeSection, setActiveSection] = useState("all");
  const [content, setContent] = useState(note?.content || "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setTitle(note?.title || "");
    setContent(note?.content || "");
    setError("");
  }, [note]);

  async function submit(event) {
    event.preventDefault();
    if (!title.trim()) {
      setError("Please add a title to your note.");
      return;
    }
    setBusy(true);
    setError("");
    await onSave({ title: title.trim(), content });
    setBusy(false);
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="editor-modal" role="dialog" aria-modal="true" aria-labelledby="editor-title">
        <div className="editor-header"><div><span className="eyebrow">{note ? "MAKE IT BETTER" : "CAPTURE A THOUGHT"}</span><h2 id="editor-title">{note ? "Edit note" : "New note"}</h2></div><button className="close-button" onClick={onClose} aria-label="Close">×</button></div>
        <form onSubmit={submit}>
          <label className="editor-label">Title<input autoFocus value={title} onChange={(event) => setTitle(event.target.value)} maxLength={120} placeholder="Give your note a title" /></label>
          <label className="editor-label">Your note<textarea value={content} onChange={(event) => setContent(event.target.value)} maxLength={20000} rows={9} placeholder="Start writing here..." /></label>
          {(error || saveError) && <p className="form-error">{error || saveError}</p>}
          <div className="editor-actions"><span>{content.length} characters</span><div><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-button" disabled={busy}>{busy ? "Saving..." : "Save note"}</button></div></div>
        </form>
      </section>
    </div>
  );
}

export default App;

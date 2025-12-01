import React, { useState, useEffect } from 'react';

const NOTES_STORAGE_KEY = 'react-notes-app';
function getInitialNotes() {
  const saved = localStorage.getItem(NOTES_STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

function NotesApp() {
  const [notes, setNotes] = useState(getInitialNotes);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState(null);
  const DUMMY_API_URL = 'http://localhost:5000/users';
  useEffect(() => {
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);
    const saveNote = async (e) => {
        e.preventDefault();

        if (!title.trim() || !content.trim()) {
            alert("Please fill all fields.");
            return;
        }
        
        const newNote = {
            id: Date.now(),
            title: title.trim(),
            content: content.trim(),
            isPinned: false,
            timestamp: Date.now(),
        };
        try {
            const response = await fetch(DUMMY_API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newNote),
            });

            if (response.ok) {
                const savedNote = await response.json();
                setNotes([savedNote, ...notes]);
                setTitle("");
                setContent("");
                alert("Note saved successfully!");
            } else {
                alert("Failed to save note to server");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Something went wrong");
        }
    };
    const deleteNote = (id) => {
        setNotes(notes.filter(note => note.id !== id));
    };

    const togglePin = (id) => {
        setNotes(notes.map(note =>
        note.id === id ? { ...note, isPinned: !note.isPinned } : note
        ));
    };

    const editNote = (note) => {
        setEditingId(note.id);
        setTitle(note.title);
        setContent(note.content);
    };

    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        note.content.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const pinnedNotes = filteredNotes.filter(note => note.isPinned)
        .sort((a, b) => b.timestamp - a.timestamp);

    const otherNotes = filteredNotes.filter(note => !note.isPinned)
        .sort((a, b) => b.timestamp - a.timestamp);

  const NoteCard = ({ note }) => (
    <div className={`p-4 rounded-xl shadow-lg transform transition-transform hover:scale-105 cursor-pointer
      ${note.isPinned 
        ? 'bg-gradient-to-r from-yellow-400 to-yellow-300 text-gray-900' 
        : 'bg-gradient-to-r from-purple-500 to-blue-500 text-white'}`}>
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-bold">{note.title}</h3>
        <button onClick={() => togglePin(note.id)} className="text-xl">
          {note.isPinned ? '📍' : '📌'}
        </button>
      </div>
      <p className="whitespace-pre-wrap mb-4">{note.content}</p>
      <div className="flex space-x-2">
        <button 
          onClick={() => editNote(note)}
          className="bg-white/20 hover:bg-white/30 text-white rounded px-3 py-1 transition">
          ✏️ Edit
        </button>
        <button 
          onClick={() => deleteNote(note.id)}
          className="bg-red-500 hover:bg-red-600 text-white rounded px-3 py-1 transition">
          🗑️ Delete
        </button>
      </div>
    </div>
  );
  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-400 via-yellow-300 to-green-300 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center text-white mb-8 drop-shadow-lg">🌈 Colorful Notes App</h1>
        <div className="bg-white/30 backdrop-blur-md p-6 rounded-xl shadow-md mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-white">{editingId ? 'Edit Note' : 'Add Note'}</h2>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 mb-4 rounded-lg border border-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="4"
            className="w-full p-3 mb-4 rounded-lg border border-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
          />
          <button
            onClick={saveNote}
            className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition">
            {editingId ? 'Save Changes' : 'Add Note'}
          </button>
        </div>

        <input
          type="text"
          placeholder="Search notes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 mb-8 rounded-lg border border-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        {pinnedNotes.length > 0 && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-4 text-white">📌 Pinned Notes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pinnedNotes.map(note => <NoteCard key={note.id} note={note} />)}
            </div>
          </div>
        )}
        <h2 className="text-2xl font-bold mb-4 text-white">{pinnedNotes.length > 0 ? 'Other Notes' : 'Your Notes'}</h2>
        {otherNotes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherNotes.map(note => <NoteCard key={note.id} note={note} />)}
          </div>
        ) : (
          <p className="text-white text-center">No notes found.</p>
        )}
      </div>
    </div>
  );
}

export default NotesApp;

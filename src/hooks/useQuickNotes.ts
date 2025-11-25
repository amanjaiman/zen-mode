import { useState, useEffect, useCallback } from "react";

export interface Note {
  id: string;
  text: string;
  x: number;
  y: number;
}

export function useQuickNotes() {
  const [notes, setNotes] = useState<Note[]>(() => {
    try {
      const stored = localStorage.getItem("zen_quick_notes");
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error("Failed to parse quick notes", e);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("zen_quick_notes", JSON.stringify(notes));
    } catch (e) {
      console.error("Failed to save quick notes", e);
    }
  }, [notes]);

  const addNote = useCallback((x: number, y: number) => {
    const newNote: Note = {
      id: Date.now().toString(),
      text: "",
      x,
      y,
    };
    setNotes((prev) => [...prev, newNote]);
    return newNote.id;
  }, []);

  const updateNote = useCallback((id: string, text: string) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, text } : note))
    );
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }, []);

  const moveNote = useCallback((id: string, x: number, y: number) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, x, y } : note))
    );
  }, []);

  return {
    notes,
    addNote,
    updateNote,
    deleteNote,
    moveNote,
  };
}

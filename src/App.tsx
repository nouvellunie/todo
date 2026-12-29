import { useEffect, useState } from "react";
import DeleteModal from "./components/DeleteModal";
import Navbar from "./components/Navbar";
import Notes from "./components/Notes";

import edit from "./assets/img/edit.svg";
import Modal from "./components/Modal";
import { Note } from "./interfaces";

const App = () => {
  const currentNotes = JSON.parse(localStorage.getItem("notes") || "[]");

  const [notes, setNotes] = useState<Note[]>(currentNotes);
  const [modalOpen, setModalOpen] = useState<boolean>(false);

  const [changedNote, setChangedNote] = useState<Note | null>(null);

  const [changeText, setChangeText] = useState<boolean>(false);

  const [searchText, setSearchText] = useState<string>("");

    const [deleteId, setDeleteId] = useState<string | null>(null);
  const deletingNote = notes.find((note) => note.id === deleteId);

  const open = (): void => {
    setChangedNote(null);
    setModalOpen(true);
    setChangeText(false);
  };

  const close = (): void => setModalOpen(false);

  const addNotes = (note: Note) => {
    if (!changedNote) {
      setNotes([...notes, note]);
    } else {
      setNotes(notes.map((e) => (e.id === note.id ? note : e)));
    }
  };

  const delNote = (id: string) =>
    setNotes(notes.filter((note) => note.id != id));

    const confirmDelete = () => {
    if (deleteId) delNote(deleteId);
    setDeleteId(null);
  };

  const changeNote = (note: Note) => {
    setModalOpen(true);
    setChangedNote(note);
    setChangeText(true);
  };

  const searchedNotes = notes.filter(
    (note) =>
      note.title?.toLowerCase().includes(searchText.toLowerCase()) ||
      note.text?.toLowerCase().includes(searchText.toLowerCase()),
  );

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  return (
    <>
      <Navbar searchText={searchText} setSearchText={setSearchText} />

      delNote={setDeleteId}

            {deletingNote && (
        <DeleteModal
          note={deletingNote}
          confirm={confirmDelete}
          close={() => setDeleteId(null)}
        />
      )}

      {!modalOpen && !deletingNote && (
        <button className="btn" onClick={open}>
          <img src={edit} alt="" />
        </button>
      )}

      {!modalOpen && (
        <button className="btn" onClick={open}>
          <img src={edit} alt="" />
        </button>
      )}
    </>
  );
};

export default App;

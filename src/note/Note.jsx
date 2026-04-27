import { useContext, useState } from "react";
import { NotesDispatchContext } from "./NoteCounter";

// Komponen Note menerima props: note (data)
export default function Note({ note }) {
  // State untuk menentukan mode edit atau tidak
  const [isEditing, setIsEditing] = useState(false);

  // mengambil fungsi dispatch dari context
  const dispatch = useContext(NotesDispatchContext);

  // Fungsi untuk mengubah text note saat input berubah
  function handleChangeText(e) {
    // menyimpan value terbaru dari input ke objek note
    dispatch({
      // copy dari note dan mengubah bagian text
      ...note,
      type: "CHANGE_NOTE",
      text: e.target.value,
    });
  }

  // Fungsi untuk mengubah status done pada note
  function handleChangeDone(e) {
    // menyimpan value terbaru dari checkbox ke objek note
    dispatch({
      // copy dari note dan mengubah bagian done
      ...note,
      type: "CHANGE_NOTE",
      done: e.target.checked,
    });
  }

  // Fungsi untuk menghapus note
  function handleDelete() {
    dispatch({
      // menghapus note berdasarkan id
      type: "DELETE_NOTE",
      id: note.id,
    });
  }

  // Komponen yang akan dirender (input atau text)
  let component;

  // Jika sedang mode edit, tampilkan input dan tombol Save
  if (isEditing) {
    component = (
      <>
        {/* input untuk mengedit text note */}
        <input value={note.text} onChange={handleChangeText} />
        {/* tombol untuk menyimpan perubahan dan keluar dari mode edit */}
        <button onClick={() => setIsEditing(false)}>Save</button>
      </>
    );
  }

  // Jika tidak mode edit, tampilkan text note dan tombol Edit
  else {
    component = (
      <>
        {/* menampilkan text note */}
        {note.text}
        {/* tombol untuk masuk ke mode edit */}
        <button onClick={() => setIsEditing(true)}>Edit</button>
      </>
    );
  }

  // Render komponen Note
  return (
    <label>
      {/* checkbox untuk status done */}
      <input type="checkbox" checked={note.done} onChange={handleChangeDone} />
      {/* komponen text atau input sesuai mode edit */}
      {component}
      {/* tombol untuk menghapus note */}
      <button onClick={handleDelete}>Delete</button>
    </label>
  );
}

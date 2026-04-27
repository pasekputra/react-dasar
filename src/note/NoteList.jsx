import { useContext, useMemo, useRef, useState } from "react";
import Note from "./Note";
import { NotesContext } from "./NoteCounter";

//  fungsi untuk menampilkan daftar note

// menerima notes props dari parents
export default function NoteList() {
  const notes = useContext(NotesContext);
  const [search, setSearch] = useState("");
  // use refrens
  const searchInput = useRef(null);

  const filteredNotes = useMemo(
    () => {
      console.info("filtering notes");

      // Ambil semua catatan yang teks-nya mengandung kata yang dicari
      return notes.filter((note) => note.text.includes(search));
    },
    // menjalankan ulang fungsi useMemo jika notes atau search berubah.
    [notes, search]
  );

  // function working, if klick the button
  function handleSearch() {
    // grab the vbalue from teh input
    // and then these value to search
    setSearch(searchInput.current.value);
  }

  return (
    <div>
      {/* searching*/}
      <input ref={searchInput} placeholder="search" />
      <button onClick={handleSearch}>Search</button>

      <ul>
        {filteredNotes.map((note) => (
          // menamabahakan key agar unik
          <li key={note.id}>
            {/* mengirim ke Note */}
            {/* tidak bperlu mengirimkan ke props */}
            <Note note={note} />
          </li>
        ))}
      </ul>
    </div>
  );
}

import { useImmerReducer } from "use-immer";
import NoteForm from "./NoteForm";
import NoteList from "./NoteList";
import { NotesContext, NotesDispatchContext } from "./NoteCounter";

let id = 0;

const initialNotes = [
  { id: id++, text: "learn html", done: false },
  { id: id++, text: "learn css", done: true },
  { id: id++, text: "learn js", done: false },
  { id: id++, text: "learn react", done: false },
];

//notes -> menyiumpan data baru dari action
// action -> berisi informasi tentang perubahan yang akan dilakukan
// Reducer untuk mengatur perubahan state
function notesReducer(notes, action) {
  if (action.type === "ADD_NOTE") {
    notes.push({
      id: id++,
      text: action.text,
      done: false,
    });
  } else if (action.type === "CHANGE_NOTE") {
    // mndapatkan indexnya di notes
    const index = notes.findIndex((note) => note.id === action.id);

    // mengubah notes index
    notes[index].text = action.text;
    notes[index].done = action.done;
  } else if (action.type === "DELETE_NOTE") {
    const index = notes.findIndex((note) => note.id === action.id);
    notes.splice(index, 1);
  }
}

export default function NoteApp() {
  // notes: state daftar catatan
  // dispatch: fungsi untuk mengirim aksi ke NOTreducer
  const [notes, dispatch] = useImmerReducer(notesReducer, initialNotes);

  return (
    <div>
      {/* Provider untuk data catatan (notes) */}
      <NotesContext.Provider value={notes}>
        {/* Provider untuk fungsi dispatch yang mengubah data */}
        <NotesDispatchContext.Provider value={dispatch}>
          {/* Judul aplikasi */}
          <h1>Note App</h1>

          {/* Komponen Form untuk menambah catatan baru */}
          <NoteForm />

          {/* Komponen untuk menampilkan daftar catatan */}
          <NoteList />
        </NotesDispatchContext.Provider>
      </NotesContext.Provider>
    </div>
  );
}

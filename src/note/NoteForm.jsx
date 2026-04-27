import { useContext, useState } from "react";
import { NotesDispatchContext } from "./NoteCounter";

// props
export default function NoteForm() {
  const [text, setText] = useState("");

  // dispatch mengambil value di notecounter file
  const dispatch = useContext(NotesDispatchContext);

  //   JIKA ADA PERUBAHAN VALUE di input
  function handleChange(e) {
    setText(e.target.value);
  }

  function handleClick() {
    setText(""); // Kosongkan input setelah klik
    // Panggil fungsi untuk menambahkan catatan rtanpa mengirim melalui props
    dispatch({
      type: "ADD_NOTE",
      text: text,
    });
  }

  return (
    <>
      <input
        type="text"
        placeholder="add note"
        value={text}
        onChange={handleChange}
      />

      <button onClick={handleClick}>Add</button>
    </>
  );
}

import { useState } from "react";

// {setItems => menerima props dari Task.jsx}
export default function TaskForm({ setItems }) {
  const [item, setItem] = useState("");

  //

  //   saat user mengetik di input, nilai terbaru akan disimpan ke state item
  function handleChange(e) {
    setItem(e.target.value);
  }

  function handleClick(e) {
    e.preventDefault();

    // value item akan di kirimkan ke items
    setItems((draft) => {
      draft.push(item);
    });

    // mengosongkan input setelah data ditambahkan ke list.
    setItem("");
  }

  return (
    <div>
      <h1>Create Task</h1>

      <form action="">
        {/* item => mengambil value di handlechange */}
        <input type="text" value={item} onChange={handleChange} />
        <button onClick={handleClick}>Add</button>
      </form>
    </div>
  );
}

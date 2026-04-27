import { useRef } from "react";
import { useState } from "react";
import GuestBookform from "./GuestBookForm";

export default function GuestBook() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const nameInput = useRef(null);

  function handleSubmit(e) {
    //MENYIMOPAN VALUE
    e.preventDefault();
    setName("");
    setMessage("");

    // bagian inpput name specificly into name
    // memebuat titk fokus kursor berada di input name
    nameInput.current.focus();

    alert(`Name: ${name}, Message: ${message}`);
  }

  return (
    <>
      <h1>Guest Book</h1>

      {/* value yang akan di kirimkan */}
      <GuestBookform ref={nameInput} name={name} setName={setName} />

      <form onSubmit={handleSubmit}>
        <label htmlFor="message">Message</label>
        <br />
        <textarea
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <br />
        <button type="submit">Submit</button>
      </form>
    </>
  );
}

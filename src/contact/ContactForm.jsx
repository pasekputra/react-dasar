import { useImmer } from "use-immer";

const initialData = {
  name: "",
  message: "",
};

export default function ContactForm() {
  // useimmer untuk menyimpan data kontak
  const [contact, setContact] = useImmer(initialData);

  function handleNameChange(e) {
    // setting setcontact

    setContact((draft) => {
      draft.name = e.target.value; // mengambil nilai terbaru dari input Name
    });
  }

  function handleMessageChange(e) {
    // setting setcontact
    setContact((draft) => {
      draft.message = e.target.value; // mengambil nilai terbaru dari input Message
    });
  }

  return (
    <div>
      <h1>contact form</h1>

      <form action="">
        <input
          type="text"
          placeholder="Name"
          value={contact.name}
          onChange={handleNameChange}
        />

        <br />

        <input
          type="text"
          placeholder="Massege"
          value={contact.message}
          onChange={handleMessageChange}
        />
      </form>

      <h1>contact detaill</h1>
      <p>name : {contact.name}</p>
      <p>name : {contact.message}</p>
    </div>
  );
}

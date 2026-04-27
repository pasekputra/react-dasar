export default function SearchForm() {
  return (
    <form action="">
      <input type="text" />
      <button
        onClick={(e) => {
          // agar tidak bisa di input
          //   e.preventDefault();
          alert(" you Searching");
        }}
      >
        Search
      </button>
    </form>
  );
}

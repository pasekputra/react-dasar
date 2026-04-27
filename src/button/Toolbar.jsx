export default function Toolbar() {
  return (
    <div
      onClick={onClick}
      style={{ padding: "10px", backgroundColor: "#f0f0f0" }}
    >
      <button onClick={onClick}>first</button>
      <button onClick={onClick}>second</button>
    </div>
  );
}

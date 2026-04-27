// {items()} => props yang menerima value dari task.jsx atau parent
export default function TaskList({ items = [] }) {
  return (
    <div>
      <h1>List Task</h1>

      <ul>
        {/* value items akan di looping dan akan di simapn di itemm */}
        {/* key index => mengidentifikasi array agar unik */}

        {items.map((itemm, index) => (
          <li key={index}>{itemm}</li>
        ))}
      </ul>
    </div>
  );
}

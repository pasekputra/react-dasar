import { useImmer } from "use-immer";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

export default function Task() {
  //   menggunakan array kosong
  const [items, setItems] = useImmer([]);

  //setitems akan mengirim ke taskform
  // items akan mengirim ke items

  return (
    <div>
      <TaskForm setItems={setItems} />
      <TaskList items={items} />
    </div>
  );
}

// import Todo

import Todo from "./Todo";

export default function TodoList() {
  // array object
  const data = [
    {
      Id: 1,
      text: "learn html",
      isCompleted: true,
      isDeleted: true,
    },
    {
      Id: 2,
      text: "learn CSS",
      isCompleted: true,
    },
    {
      Id: 3,
      text: "learn JavaScript",
      isCompleted: true,
    },
    {
      Id: 4,
      text: "learn ReactJS",
      isCompleted: true,
    },
  ];

  //   konversi
  // array function
  //   cara oldschool
  //   const todos = data.map((todo) => <Todo key={todo.id} {...todo} />);

  return (
    // new
    <ul>
      {data.map((todo) => (
        // spread operator
        <Todo key={todo.id} {...todo} />
      ))}
    </ul>
  );
}

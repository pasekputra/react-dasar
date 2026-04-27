import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import HelloWolrd from "./HelloWorld";
import Container from "./container";
import TodoList from "../todolist/TodoList";
import Table from "../table/Table";
import AlertButton from "../button/AlertButton";
import MyButton from "../button/MyButton";
// import Toolbar from "../button/Toolbar";
import SearchForm from "../form/SearchForm";
import SayHelloForm from "../form/SayHelloForm";
import Counter from "../form/Counter";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Container>
      {/* hello world akan di bungkus di {children} */}

      <HelloWolrd />
      <TodoList />
      <Table />

      <AlertButton
        text="click me  "
        message="
      thank you for excited"
      />

      <MyButton text={"SMASH ME"} onSmash={() => alert("you smash me")} />

      {/* tidak bisa */}
      {/* <Toolbar
        onClick={(e) => {
          e.stopPropagation();
          alert("Toolbar clicked");
        }}
      /> */}

      <SearchForm />

      <SayHelloForm />
      <Counter />
    </Container>
  </StrictMode>
);

import { useState } from "react";
import TodoLists from "./components/todoLists";

const initialTodoLists = ["Study", "Exercise", "Grocery Shopping"];

function App() {
  const [todo, setTodo] = useState("");

  const [todoLists, setTodoLists] = useState(initialTodoLists);

  return (
    <>
      <input
        type="text"
        className="border p-2 m-4"
        placeholder="Add new todo"
        onChange={(e) => setTodo(e.target.value)}
      />

      <button
        onClick={() => {
          setTodoLists([...todoLists, todo]);
          setTodo("");
        }}
      >
        Add Todo
      </button>

      <TodoLists todoLists={todoLists} setTodoLists={setTodoLists} />
    </>
  );
}

export default App;
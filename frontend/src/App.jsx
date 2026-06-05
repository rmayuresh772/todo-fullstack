import { useEffect, useState } from "react";
import api from "./api/axios";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await api.get("/todos");
        setTodos(response.data);
      } catch (error) {
        console.error("Error fetching todos:", error);
      }
    };

    fetchTodos();
  }, []);

  const addTodo = async (title) => {
    try {
      const response = await api.post("/todos", {
        title,
      });

      setTodos((prev) => [...prev, response.data]);
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo App</h1>

      <TodoForm onAdd={addTodo} />

      <TodoList todos={todos} />
    </div>
  );
}

export default App;
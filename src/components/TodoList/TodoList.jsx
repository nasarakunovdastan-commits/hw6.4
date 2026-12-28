import { useState } from "react";
import classes from "./TodoList.module.css";

export const TodoList = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: "Записаться на тест-драйв" },
  ]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const [viewTodo, setViewTodo] = useState(null);

  const saveTodo = () => {
    if (text.trim() === "") return;

    if (editId === null) {
      setTodos([...todos, { id: Date.now(), text: text }]);
    } else {
      setTodos(
        todos.map((todo) =>
          todo.id === editId ? { id: editId, text: text } : todo,
        ),
      );
      setEditId(null);
    }
    setText("");
    setViewTodo(null);
  };

  const editTodo = (todo) => {
    setEditId(todo.id);
    setText(todo.text);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
    setViewTodo(null);
    if (id === editId) {
      setEditId(null);
      setText("");
    }
  };

  return (
    <div>
      <h2>Мои задачи</h2>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Новая задача"
      />
      <button onClick={saveTodo}>
        {editId === null ? "Добавить" : "Сохранить"}
      </button>

      <ul>
        {todos.map((todo) => (
          <li className={classes.item} key={todo.id}>
            <span className={classes.text}>{todo.text}</span>
            <button onClick={() => setViewTodo(todo)}>Просмотр</button>
            <button onClick={() => editTodo(todo)}>Изменить</button>
            <button onClick={() => deleteTodo(todo.id)}>Удалить</button>
          </li>
        ))}
      </ul>

      {viewTodo && (
        <div className={classes.view}>
          <p>{viewTodo.text}</p>
          <button onClick={() => setViewTodo(null)}>Закрыть</button>
        </div>
      )}
    </div>
  );
};

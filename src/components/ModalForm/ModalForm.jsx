import { useState } from "react";
import classes from "./ModalForm.module.css";

const API = "http://localhost:3000/reviews";

const postReview = async (data) => {
  const response = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Ошибка отправки: ${response.status}`);
  }

  return response.json();
};

export const ModalForm = ({ onAdd, onClose }) => {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSending) return;

    if (name.trim().length < 2) {
      setError("Имя должно содержать минимум 2 символа");
      return;
    }

    if (text.trim().length < 10) {
      setError("Отзыв должен содержать минимум 10 символов");
      return;
    }

    try {
      setError("");
      setIsSending(true);
      const newReview = await postReview({
        name: name.trim(),
        text: text.trim(),
      });
      onAdd(newReview);
    } catch (error) {
      console.error(error);
      setError("Не удалось отправить. Проверьте, запущен ли сервер.");
      setIsSending(false);
    }
  };

  return (
    <div className={classes.overlay}>
      <form className={classes.modal} onSubmit={handleSubmit} noValidate>
        <h2>Новый отзыв</h2>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Имя"
        />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Текст отзыва"
        />
        {error && <p className={classes.error}>{error}</p>}
        <button disabled={isSending}>
          {isSending ? "Отправка..." : "Отправить"}
        </button>
        <button type="button" onClick={onClose}>
          Закрыть
        </button>
      </form>
    </div>
  );
};

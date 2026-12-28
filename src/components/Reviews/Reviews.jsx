import { useEffect, useState } from "react";
import { ModalForm } from "../ModalForm/ModalForm";
import classes from "./Reviews.module.css";

const API = "http://localhost:3000/reviews";

// получение отзывов: бросает ошибку, если сервер ответил неуспешно
const getReviews = async () => {
  const response = await fetch(API);

  if (!response.ok) {
    throw new Error(`Ошибка загрузки: ${response.status}`);
  }

  return response.json();
};

export const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadReviews = async () => {
      try {
        const data = await getReviews();
        setReviews(data);
      } catch (error) {
        console.error(error);
        setError("Не удалось загрузить отзывы. Проверьте, запущен ли сервер.");
      }
    };

    loadReviews();
  }, []);

  const addReview = (newReview) => {
    setReviews((prev) => [...prev, newReview]);
    setIsOpen(false);
  };

  return (
    <div>
      <h2>Отзывы</h2>
      <button onClick={() => setIsOpen(true)}>Оставить отзыв</button>

      {error && <p>{error}</p>}

      {reviews.map((review) => (
        <div className={classes.review} key={review.id}>
          <h3>{review.name}</h3>
          <p>{review.text}</p>
        </div>
      ))}

      {isOpen && (
        <ModalForm onAdd={addReview} onClose={() => setIsOpen(false)} />
      )}
    </div>
  );
};

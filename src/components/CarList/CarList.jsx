import classes from "./CarList.module.css";

export const CarList = () => {
  // image: положите фото в public/cars/ и напишите, например, '/cars/phantom.jpg'
  const cars = [
    {
      id: 1,
      brand: "Rolls-Royce",
      model: "Phantom",
      type: "Седан",
      text: "Тишина в салоне и мягкий ход.",
      image: "/cars/rolls.jpeg",
    },
    {
      id: 2,
      brand: "Bentley",
      model: "Continental GT",
      type: "Гран-туризмо",
      text: "Мощное купе для дальних поездок.",
      image: "/cars/bentley.jpg",
    },
    {
      id: 3,
      brand: "Ferrari",
      model: "Roma",
      type: "Купе",
      text: "Элегантный итальянский характер.",
      image: "/cars/ferrari.webp",
    },
    {
      id: 4,
      brand: "Aston Martin",
      model: "DB12",
      type: "Гран-туризмо",
      text: "Британский стиль и спортивный силуэт.",
      image: "/cars/aston.jpg",
    },
    {
      id: 5,
      brand: "Mercedes-Maybach",
      model: "S-Class",
      type: "Внедорожник",
      text: "Комфорт на уровне бизнес-джета.",
      image: "/cars/mers.jpg",
    },
    {
      id: 6,
      brand: "Range Rover",
      model: "SV",
      type: "Внедорожник",
      text: "Роскошь и на бездорожье.",
      image: "/cars/range.jpg",
    },
  ];

  return (
    <div className={classes.list}>
      {cars.map((car) => (
        <article className={classes.card} key={car.id}>
          <div className={classes.picture}>
            {car.image ? (
              <img src={car.image} alt={`${car.brand} ${car.model}`} />
            ) : (
              <span>{car.brand}</span>
            )}
          </div>
          <div className={classes.info}>
            <h2>{car.model}</h2>
            <p className={classes.type}>
              {car.brand}, {car.type.toLowerCase()}
            </p>
            <p>{car.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
};

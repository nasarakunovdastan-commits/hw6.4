import { CarList } from "./components/CarList/CarList";
import { TodoList } from "./components/TodoList/TodoList";
import { Reviews } from "./components/Reviews/Reviews";

export const App = () => {
  return (
    <div>
      <h1>Люксовые авто</h1>
      <CarList />
      <TodoList />
      <Reviews />
    </div>
  );
};

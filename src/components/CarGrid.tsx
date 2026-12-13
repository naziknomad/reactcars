import type { Car } from "../types";
import CarCard from "./CarCard";

interface CarGridProps {
  cars: Car[];
  onOpen: (car: Car) => void;
}

export default function CarGrid({ cars, onOpen }: CarGridProps) {
  if (cars.length === 0) return <p className="empty">Пока нет машин</p>;
  return (
    <div className="grid">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} onOpen={() => onOpen(car)} />
      ))}
    </div>
  );
}

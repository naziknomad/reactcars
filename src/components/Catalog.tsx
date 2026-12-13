import { useState } from "react";
import { cars } from "../data/cars";
import type { BodyType, Car } from "../types";
import CarCard from "./CarCard";
import CarSheet from "./CarSheet";
import CategoryButton from "./CategoryButton";

const categories: { id: BodyType | "all"; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "suv", label: "Кроссоверы" },
  { id: "sedan", label: "Седаны" },
];

export default function Catalog() {
  const [selected, setSelected] = useState<Car | null>(null);
  const [category, setCategory] = useState<BodyType | "all">("all");
  const visible = category === "all" ? cars : cars.filter((c) => c.body === category);
  return (
    <>
      <nav className="chips" aria-label="Категории">
        {categories.map((c) => (
          <CategoryButton
            key={c.id}
            label={c.label}
            count={c.id === "all" ? cars.length : cars.filter((car) => car.body === c.id).length}
            active={category === c.id}
            onClick={() => setCategory(c.id)}
          />
        ))}
      </nav>
      <main className="grid">
        {visible.map((car) => (
          <CarCard key={car.id} car={car} onOpen={() => setSelected(car)} />
        ))}
      </main>
      {selected && <CarSheet car={selected} onClose={() => setSelected(null)} />}
    </>
  );
}

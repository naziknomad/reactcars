import { cars } from "../data/cars";
import type { Category } from "../types";
import CategoryButton from "./CategoryButton";

const categories: { id: Category; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "suv", label: "Кроссоверы" },
  { id: "sedan", label: "Седаны" },
];

interface CategoryFilterProps {
  value: Category;
  onChange: (category: Category) => void;
}

export default function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  return (
    <nav className="filter" aria-labelledby="filter-label">
      <p className="filter-label" id="filter-label">
        Тип кузова
      </p>
      <div className="chips">
        {categories.map((c) => (
          <CategoryButton
            key={c.id}
            label={c.label}
            count={c.id === "all" ? cars.length : cars.filter((car) => car.body === c.id).length}
            active={value === c.id}
            onClick={() => onChange(c.id)}
          />
        ))}
      </div>
    </nav>
  );
}

import { useState } from "react";
import { cars, type BodyType, type Car } from "./cars";
import CarImage from "./CarImage";
import CategoryButton from "./CategoryButton";
import LeadForm from "./LeadForm";
import ThemeToggle from "./ThemeToggle";
import "./App.css";

const num = new Intl.NumberFormat("ru-RU");
const money = { format: (v: number) => `${num.format(v)} ₸` };

function CarCard({ car, onOpen }: { car: Car; onOpen: () => void }) {
  return (
    <article className="card">
      <div className="card-media">
        <CarImage body={car.body} color={car.color} />
        <span className="badge">{car.year}</span>
      </div>
      <div className="card-body">
        <p className="brand">{car.brand}</p>
        <h2 className="model">{car.model}</h2>
        <ul className="specs">
          <li>{car.power} л.с.</li>
          <li>0–100 за {car.acceleration} с</li>
          <li>{num.format(car.mileage)} км</li>
        </ul>
        <div className="card-foot">
          <span className="price">{money.format(car.price)}</span>
          <button className="btn" onClick={onOpen}>
            Подробнее
          </button>
        </div>
      </div>
    </article>
  );
}

function CarSheet({ car, onClose }: { car: Car; onClose: () => void }) {
  const rows: [string, string][] = [
    ["Год", String(car.year)],
    ["Двигатель", car.engine],
    ["Мощность", `${car.power} л.с.`],
    ["Разгон 0–100", `${car.acceleration} с`],
    ["Привод", car.drive],
    ["Пробег", `${num.format(car.mileage)} км`],
    ["Кузов", car.body === "suv" ? "Кроссовер" : "Седан"],
  ];
  const [lead, setLead] = useState(false);
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Закрыть">
          ×
        </button>
        {lead ? (
          <LeadForm carName={`${car.brand} ${car.model}`} onBack={() => setLead(false)} />
        ) : (
          <>
            <CarImage body={car.body} color={car.color} />
            <p className="brand">{car.brand}</p>
            <h2 className="model">{car.model}</h2>
            <dl className="table">
              {rows.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="price sheet-price">{money.format(car.price)}</p>
            <div className="actions">
              <a className="btn btn-ghost" href="tel:+70000000000">
                Позвонить
              </a>
              <button type="button" className="btn" onClick={() => setLead(true)}>
                Оставить заявку
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const categories: { id: BodyType | "all"; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "suv", label: "Кроссоверы" },
  { id: "sedan", label: "Седаны" },
];

export default function App() {
  const [selected, setSelected] = useState<Car | null>(null);
  const [category, setCategory] = useState<BodyType | "all">("all");
  const visible = category === "all" ? cars : cars.filter((c) => c.body === category);
  return (
    <>
      <header className="header">
        <span className="logo">Reactcars</span>
        <div className="header-right">
          <span className="count">{cars.length} авто в наличии</span>
          <ThemeToggle />
        </div>
      </header>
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

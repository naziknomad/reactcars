import { useState } from "react";
import { cars, type Car } from "./cars";
import CarImage from "./CarImage";
import "./App.css";

const money = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const num = new Intl.NumberFormat("ru-RU");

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
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Закрыть">
          ×
        </button>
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
        <div className="card-foot">
          <span className="price">{money.format(car.price)}</span>
          <a className="btn" href="tel:+70000000000">
            Позвонить
          </a>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState<Car | null>(null);
  return (
    <>
      <header className="header">
        <span className="logo">Reactcars</span>
        <span className="count">{cars.length} авто в наличии</span>
      </header>
      <main className="grid">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} onOpen={() => setSelected(car)} />
        ))}
      </main>
      {selected && <CarSheet car={selected} onClose={() => setSelected(null)} />}
    </>
  );
}

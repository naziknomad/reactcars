import { useState } from "react";
import type { Car } from "../types";
import { money, num } from "../utils/format";
import CarImage from "./CarImage";
import LeadForm from "./LeadForm";

export default function CarSheet({ car, onClose }: { car: Car; onClose: () => void }) {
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

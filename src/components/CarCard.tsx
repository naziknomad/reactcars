import type { Car } from "../types";
import { money, num } from "../utils/format";
import CarImage from "./CarImage";

export default function CarCard({ car, onOpen }: { car: Car; onOpen: () => void }) {
  return (
    <article className="card">
      <div className="card-media">
        <CarImage body={car.body} color={car.color} />
        <span className="badge">{car.year}</span>
      </div>
      <div className="card-body">
        <p className="brand">{car.brand}</p>
        <h3 className="model">{car.model}</h3>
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

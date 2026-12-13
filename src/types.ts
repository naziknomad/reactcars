export type BodyType = "suv" | "sedan";

export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  body: BodyType;
  color: string;
  engine: string;
  power: number;
  acceleration: number;
  drive: string;
  mileage: number;
}

export interface DayHours {
  day: string;
  open: string | null;
  close: string | null;
}

export type Page = "catalog" | "hours";

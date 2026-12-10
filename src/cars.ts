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

export const cars: Car[] = [
  {
    id: "lexus-rx",
    brand: "Lexus",
    model: "RX 350",
    year: 2024,
    price: 35_600_000,
    body: "suv",
    color: "#8a8f98",
    engine: "2.4 л, бензин, турбо",
    power: 279,
    acceleration: 7.5,
    drive: "Полный",
    mileage: 12_000,
  },
  {
    id: "porsche-cayenne",
    brand: "Porsche",
    model: "Cayenne S",
    year: 2023,
    price: 58_200_000,
    body: "suv",
    color: "#1f3a5f",
    engine: "4.0 л V8, бензин, битурбо",
    power: 474,
    acceleration: 4.7,
    drive: "Полный",
    mileage: 18_500,
  },
  {
    id: "range-rover-sport",
    brand: "Land Rover",
    model: "Range Rover Sport",
    year: 2024,
    price: 54_500_000,
    body: "suv",
    color: "#2f4a3a",
    engine: "3.0 л I6, бензин, mild hybrid",
    power: 400,
    acceleration: 5.9,
    drive: "Полный",
    mileage: 7_800,
  },
  {
    id: "bmw-7",
    brand: "BMW",
    model: "7 Series 740i",
    year: 2023,
    price: 50_300_000,
    body: "sedan",
    color: "#111418",
    engine: "3.0 л I6, бензин, турбо",
    power: 375,
    acceleration: 5.4,
    drive: "Задний",
    mileage: 21_300,
  },
  {
    id: "porsche-panamera",
    brand: "Porsche",
    model: "Panamera 4",
    year: 2024,
    price: 61_500_000,
    body: "sedan",
    color: "#8c1c1c",
    engine: "2.9 л V6, бензин, битурбо",
    power: 348,
    acceleration: 5.1,
    drive: "Полный",
    mileage: 5_200,
  },
];

import type { BodyType } from "../types";

// Условный силуэт вместо фото: без чужих изображений и авторских прав
export default function CarImage({ body, color }: { body: BodyType; color: string }) {
  const path =
    body === "suv"
      ? "M20 92 L28 62 Q32 50 46 48 L92 40 Q104 26 124 24 L196 24 Q214 24 226 40 L258 50 Q280 54 284 70 L288 92 Z"
      : "M14 94 L20 72 Q26 62 44 60 L96 54 Q118 34 146 32 L198 32 Q220 34 238 52 L270 58 Q290 62 292 80 L292 94 Z";
  return (
    <svg className="car-img" viewBox="0 0 300 120" role="img" aria-label="Силуэт автомобиля">
      <ellipse cx="150" cy="106" rx="130" ry="6" fill="rgba(0,0,0,.12)" />
      <path d={path} fill={color} />
      <circle cx="78" cy="94" r="16" fill="#1b1b1b" />
      <circle cx="78" cy="94" r="7" fill="#c9ccd1" />
      <circle cx="226" cy="94" r="16" fill="#1b1b1b" />
      <circle cx="226" cy="94" r="7" fill="#c9ccd1" />
    </svg>
  );
}

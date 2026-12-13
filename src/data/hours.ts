import type { DayHours } from "../types";

// График работы автосалона. Поменяйте часы здесь: формат "ЧЧ:ММ", null = выходной.
// Дни идут с понедельника.
export const hours: DayHours[] = [
  { day: "Понедельник", open: "09:00", close: "19:00" },
  { day: "Вторник", open: "09:00", close: "19:00" },
  { day: "Среда", open: "09:00", close: "19:00" },
  { day: "Четверг", open: "09:00", close: "19:00" },
  { day: "Пятница", open: "09:00", close: "19:00" },
  { day: "Суббота", open: "10:00", close: "17:00" },
  { day: "Воскресенье", open: null, close: null },
];

export const contacts = {
  address: "г. Алматы, ул. Примерная, 1",
  phone: "+7 (000) 000-00-00",
  phoneHref: "tel:+70000000000",
};

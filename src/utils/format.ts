export const num = new Intl.NumberFormat("ru-RU");
export const money = { format: (v: number) => `${num.format(v)} ₸` };

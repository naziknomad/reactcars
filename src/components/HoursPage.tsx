import { contacts, hours } from "../data/hours";

const toMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

// Индекс дня с понедельника (0) по воскресенье (6)
const todayIndex = () => (new Date().getDay() + 6) % 7;

function status() {
  const now = new Date();
  const today = hours[todayIndex()];
  const minutes = now.getHours() * 60 + now.getMinutes();
  if (today.open && today.close) {
    const open = toMinutes(today.open);
    const close = toMinutes(today.close);
    if (minutes >= open && minutes < close) return { open: true, text: `Открыто до ${today.close}` };
    if (minutes < open) return { open: false, text: `Закрыто, откроемся сегодня в ${today.open}` };
  }
  for (let i = 1; i <= 7; i++) {
    const next = hours[(todayIndex() + i) % 7];
    if (next.open) {
      const when = i === 1 ? "завтра" : next.day.toLowerCase();
      return { open: false, text: `Закрыто, откроемся ${when} в ${next.open}` };
    }
  }
  return { open: false, text: "Закрыто" };
}

export default function HoursPage() {
  const current = status();
  const today = todayIndex();
  return (
    <main className="page">
      <section className="panel">
        <h1 className="page-title">Время работы</h1>
        <p className={current.open ? "status status-open" : "status status-closed"}>
          <span className="dot" aria-hidden="true" />
          {current.text}
        </p>
        <dl className="table hours">
          {hours.map((d, i) => (
            <div key={d.day} className={i === today ? "today" : undefined}>
              <dt>
                {d.day}
                {i === today && <span className="today-tag">сегодня</span>}
              </dt>
              <dd>{d.open && d.close ? `${d.open}–${d.close}` : "Выходной"}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="panel">
        <p className="brand">Адрес</p>
        <p className="contact">{contacts.address}</p>
        <p className="brand contact-label">Телефон</p>
        <p className="contact">{contacts.phone}</p>
        <a className="btn btn-wide" href={contacts.phoneHref}>
          Позвонить
        </a>
      </section>
    </main>
  );
}

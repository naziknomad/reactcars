import { useState, type FormEvent } from "react";

interface LeadFormProps {
  carName: string;
  onBack: () => void;
}

// Пока без бэкенда: заявка только проверяется и показывается сообщение
export default function LeadForm({ carName, onBack }: LeadFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Укажите ФИО";
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 12) next.phone = "Укажите номер телефона";
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  }

  if (sent) {
    return (
      <div className="lead-done">
        <h2 className="model">Заявка отправлена</h2>
        <p>Мы свяжемся с вами по номеру <span className="nowrap">{phone}</span> и расскажем про {carName}.</p>
        <button type="button" className="btn btn-wide" onClick={onBack}>
          Вернуться к авто
        </button>
      </div>
    );
  }

  return (
    <form className="lead" onSubmit={submit} noValidate>
      <h2 className="model">Оставить заявку</h2>
      <p className="lead-car">{carName}</p>
      <label className="field">
        <span>ФИО</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          placeholder="Иванов Иван Иванович"
          aria-invalid={!!errors.name}
        />
        {errors.name && <small>{errors.name}</small>}
      </label>
      <label className="field">
        <span>Номер телефона</span>
        <input
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          autoComplete="tel"
          placeholder="+7 700 000 00 00"
          aria-invalid={!!errors.phone}
        />
        {errors.phone && <small>{errors.phone}</small>}
      </label>
      <div className="actions">
        <button type="button" className="btn btn-ghost" onClick={onBack}>
          Назад
        </button>
        <button type="submit" className="btn">
          Отправить
        </button>
      </div>
    </form>
  );
}

import { routes } from "../routes";
import type { Page } from "../types";

export default function Tabs({ page, onNavigate }: { page: Page; onNavigate: (p: Page) => void }) {
  const items: { id: Page; label: string }[] = [
    { id: "catalog", label: "Автомобили" },
    { id: "hours", label: "Время работы" },
  ];
  return (
    <nav className="tabs" aria-label="Разделы">
      {items.map((t) => (
        <a
          key={t.id}
          href={routes[t.id]}
          className={page === t.id ? "tab tab-active" : "tab"}
          aria-current={page === t.id ? "page" : undefined}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
            e.preventDefault();
            onNavigate(t.id);
          }}
        >
          {t.label}
        </a>
      ))}
    </nav>
  );
}

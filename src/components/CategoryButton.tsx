interface CategoryButtonProps {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}

export default function CategoryButton({ label, count, active, onClick }: CategoryButtonProps) {
  return (
    <button
      type="button"
      className={active ? "chip chip-active" : "chip"}
      aria-pressed={active}
      onClick={onClick}
    >
      {label}
      <span className="chip-count">{count}</span>
    </button>
  );
}

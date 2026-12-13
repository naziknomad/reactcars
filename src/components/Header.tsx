import { cars } from "../data/cars";
import ThemeToggle from "./ThemeToggle";

export default function Header({ onHome }: { onHome: () => void }) {
  return (
    <header className="header">
      <a
        className="logo"
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onHome();
        }}
      >
        Reactcars
      </a>
      <div className="header-right">
        <span className="count">{cars.length} авто в наличии</span>
        <ThemeToggle />
      </div>
    </header>
  );
}

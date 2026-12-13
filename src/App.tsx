import { useEffect, useState } from "react";
import CarGrid from "./components/CarGrid";
import CarSheet from "./components/CarSheet";
import CategoryFilter from "./components/CategoryFilter";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HoursPage from "./components/HoursPage";
import Section from "./components/Section";
import Tabs from "./components/Tabs";
import { cars } from "./data/cars";
import { pageFromPath, routes } from "./routes";
import type { Car, Category, Page } from "./types";
import "./App.css";

export default function App() {
  const [page, setPage] = useState<Page>(pageFromPath);
  const [category, setCategory] = useState<Category>("all");
  const [selected, setSelected] = useState<Car | null>(null);
  const visible = category === "all" ? cars : cars.filter((c) => c.body === category);
  const newCars = visible.filter((c) => c.isNew);
  const premiumCars = visible.filter((c) => c.price > 50_000_000);
  useEffect(() => {
    const onPop = () => {
      setPage(pageFromPath());
      setSelected(null);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  useEffect(() => {
    document.title = page === "hours" ? "Время работы · Reactcars" : "Reactcars";
  }, [page]);
  const navigate = (p: Page) => {
    if (p !== page) window.history.pushState(null, "", routes[p]);
    setPage(p);
    window.scrollTo(0, 0);
  };
  return (
    <>
      <Header onHome={() => navigate("catalog")} />
      <Tabs page={page} onNavigate={navigate} />
      {page === "hours" ? (
        <HoursPage />
      ) : (
        <>
          <CategoryFilter value={category} onChange={setCategory} />
          <main>
            <Section title="Новинки" count={newCars.length}>
              <CarGrid cars={newCars} onOpen={setSelected} />
            </Section>
            <Section title="Все машины" count={visible.length}>
              <CarGrid cars={visible} onOpen={setSelected} />
            </Section>
            <Section title="Дороже 50 млн" count={premiumCars.length}>
              <CarGrid cars={premiumCars} onOpen={setSelected} />
            </Section>
          </main>
          {selected && <CarSheet car={selected} onClose={() => setSelected(null)} />}
        </>
      )}
      <Footer />
    </>
  );
}

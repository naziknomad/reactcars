import { useEffect, useState } from "react";
import Catalog from "./components/Catalog";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HoursPage from "./components/HoursPage";
import Tabs from "./components/Tabs";
import { pageFromPath, routes } from "./routes";
import type { Page } from "./types";
import "./App.css";

export default function App() {
  const [page, setPage] = useState<Page>(pageFromPath);
  useEffect(() => {
    const onPop = () => setPage(pageFromPath());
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
      {page === "hours" ? <HoursPage /> : <Catalog />}
      <Footer />
    </>
  );
}

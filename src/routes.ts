import type { Page } from "./types";

export const routes: Record<Page, string> = { catalog: "/", hours: "/hours" };
export const pageFromPath = (): Page => (window.location.pathname.replace(/\/$/, "") === "/hours" ? "hours" : "catalog");

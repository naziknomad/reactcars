import type { CloudflareConfig } from "cf/config";

export default {
  worker: {
    name: "reactcars",
    compatibilityDate: "2026-12-07",
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
} satisfies CloudflareConfig;

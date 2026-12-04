import { defineConfig, devices } from "@playwright/test";

const BASE = process.env.BASE_URL ?? "http://localhost:3211";

/** Testes contra o build estático (rode `npm run build` antes). Com BASE_URL, testa o site publicado. */
export default defineConfig({
  testDir: "tests",
  timeout: 60_000,
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: BASE },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "celular", use: { ...devices["Pixel 7"] } },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: "npx -y serve@14.2.4 out -l tcp://localhost:3211 --no-port-switching", url: BASE, reuseExistingServer: true, timeout: 120_000 },
});

import next from "eslint-config-next";
export default [...next, { ignores: ["out/**", ".next/**", "scripts/**", "playwright-report/**", "test-results/**"] }];

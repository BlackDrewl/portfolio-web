import nextJest from "next/jest.js";

// next/jest compiles with SWC like the app, reads next.config and tsconfig paths, and stubs out CSS imports.
const createJestConfig = nextJest({ dir: "./" });

/** @type {import('jest').Config} */
const config = {
  testEnvironment: "jsdom",
  // A running dev server rewrites .next while Jest indexes files, which crashes the run.
  modulePathIgnorePatterns: ["<rootDir>/.next/"],
  // Imports with @/ already work; this is for jest.mock("@/..."), which doesn't go through the compiler.
  moduleNameMapper: { "^@/(.*)$": "<rootDir>/src/$1" },
};

export default createJestConfig(config);

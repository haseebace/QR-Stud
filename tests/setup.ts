import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// DOM suites opt in with @vitest-environment jsdom; encoder tests stay in Node.
afterEach(() => {
  if (typeof document !== "undefined") cleanup();
});

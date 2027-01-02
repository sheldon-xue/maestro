import { describe, expect, it } from "vitest";
import { APP_NAME, APP_STAGE } from "./app-meta";

describe("app-meta", () => {
  it("exposes app identity", () => {
    expect(APP_NAME).toBe("Maestro Workbench");
    expect(APP_STAGE).toBe("I1-T05 command palette");
  });
});

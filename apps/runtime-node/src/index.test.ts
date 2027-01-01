import { describe, expect, it } from "vitest";
import { nextHeartbeat } from "./index";

describe("nextHeartbeat", () => {
  it("increments seq from zero", () => {
    const first = nextHeartbeat(undefined, "dev1");
    expect(first.seq).toBe(1);
    expect(first.deviceId).toBe("dev1");
  });

  it("continues from previous heartbeat", () => {
    const next = nextHeartbeat({ deviceId: "dev1", seq: 5, ts: 0 }, "dev1");
    expect(next.seq).toBe(6);
  });
});

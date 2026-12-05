import { describe, it, expect } from "vitest";
import { noteDraftState } from "../index";

describe("noteDraftState", () => {
  it("cannot save an empty or whitespace draft", () => {
    expect(noteDraftState("  \n", null, 10).canSave).toBe(false);
  });

  it("cannot save a draft identical to the saved note", () => {
    expect(noteDraftState("hello ", "hello", 10).canSave).toBe(false);
  });

  it("can save a changed draft", () => {
    const state = noteDraftState("hello!", "hello", 10);
    expect(state).toMatchObject({ length: 6, remaining: 4, canSave: true });
  });

  it("cannot save a draft over the limit", () => {
    const state = noteDraftState("x".repeat(11), null, 10);
    expect(state).toMatchObject({
      tooLong: true,
      remaining: -1,
      canSave: false,
    });
  });
});

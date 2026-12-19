import { describe, expect, it } from "vitest";
import { richText } from "../telegram/library";

describe("Telegram rich text", () => {
  it("parses supported inline markdown", () => {
    expect(richText("Hello **world**, _OpenUI_, `code`, [link](https://example.com)")).toEqual([
      "Hello ",
      { type: "bold", text: "world" },
      ", ",
      { type: "italic", text: "OpenUI" },
      ", ",
      { type: "code", text: "code" },
      ", ",
      { type: "url", text: "link", url: "https://example.com" },
    ]);
  });

  it("handles long unmatched markdown delimiters in linear time", () => {
    const text = "[".repeat(10_000) + "*".repeat(10_000);
    expect(richText(text)).toBe(text);
  });
});

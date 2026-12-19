import { describe, expect, it } from "vitest";
import { isValidUrl } from "./utilsFn";

describe("isValidUrl", () => {
  it("accepts HTTP(S) domains and IP addresses with optional schemes", () => {
    expect(isValidUrl("example.com")).toBe(true);
    expect(isValidUrl("https://example.com/path?query=value#section")).toBe(true);
    expect(isValidUrl("127.0.0.1")).toBe(true);
    expect(isValidUrl("999.999.999.999")).toBe(false);
  });

  it("rejects malformed, credential-bearing, and non-HTTP URLs", () => {
    expect(isValidUrl("not a url")).toBe(false);
    expect(isValidUrl("https://user:pass@example.com")).toBe(false);
    expect(isValidUrl("https://@example.com")).toBe(false);
    expect(isValidUrl("https://example..com")).toBe(false);
    expect(isValidUrl("ftp://example.com")).toBe(false);
  });
});

function isValidHostname(hostname: string): boolean {
  const labels = hostname.split(".");
  if (labels.length === 4 && labels.every((label) => label.length > 0 && label.length <= 3)) {
    let isIpv4 = true;
    for (const label of labels) {
      let value = 0;
      for (const char of label) {
        if (char < "0" || char > "9") {
          isIpv4 = false;
          break;
        }
        value = value * 10 + char.charCodeAt(0) - 48;
      }
      if (!isIpv4 || value > 255) return false;
    }
    return true;
  }
  if (labels.length < 2) return false;

  for (const label of labels) {
    if (!label || label.startsWith("-") || label.endsWith("-")) return false;
    for (const char of label) {
      if (!((char >= "a" && char <= "z") || (char >= "0" && char <= "9") || char === "-")) {
        return false;
      }
    }
  }
  const tld = labels[labels.length - 1]!;
  if (tld.length < 2) return false;
  for (const char of tld) {
    if (char < "a" || char > "z") return false;
  }
  return true;
}

export const isValidUrl = (value: unknown): boolean => {
  if (typeof value !== "string") return false;
  const str = value.trim();
  if (!str) return false;

  const candidate = /^https?:\/\//i.test(str) ? str : `http://${str}`;
  try {
    const url = new URL(candidate);
    const authorityStart = candidate.indexOf("//") + 2;
    const authorityEnd = candidate.slice(authorityStart).search(/[/?#]/);
    const authority = candidate.slice(
      authorityStart,
      authorityEnd < 0 ? undefined : authorityStart + authorityEnd,
    );
    return (
      (url.protocol === "http:" || url.protocol === "https:") &&
      !authority.includes("@") &&
      isValidHostname(url.hostname)
    );
  } catch {
    return false;
  }
};

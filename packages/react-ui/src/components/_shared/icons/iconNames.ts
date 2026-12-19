/**
 * Normalize PascalCase/camelCase input to kebab-case candidates for
 * `lucide-react/dynamicIconImports` map keys. Unlike kebab → Pascal, this
 * direction is ambiguous around digits (`ArrowUp10` is `arrow-up-1-0`
 * upstream, but `Axis3d` is `axis-3d`). Dimension-shaped names add another
 * ambiguity (`Grid2x2` is exported as both `grid-2x2` and `grid-2-x-2`), so
 * callers try each deterministic candidate in priority order.
 */
export const toKebabIconCandidates = (name: string): string[] => {
  const input = name.trim().replace(/[\s_]+/g, "-");
  let base = "";
  for (let i = 0; i < input.length; i++) {
    const current = input[i]!;
    const previous = input[i - 1];
    const next = input[i + 1];
    const uppercase = current >= "A" && current <= "Z";
    const previousUppercase = previous !== undefined && previous >= "A" && previous <= "Z";
    const previousLowercase = previous !== undefined && previous >= "a" && previous <= "z";
    const previousDigit = previous !== undefined && previous >= "0" && previous <= "9";
    const nextLowercase = next !== undefined && next >= "a" && next <= "z";
    const currentDigit = current >= "0" && current <= "9";
    const startsAcronymTail = uppercase && previousUppercase && nextLowercase;
    const startsWord = uppercase && (previousLowercase || previousDigit);
    const startsNumber =
      currentDigit &&
      previous !== undefined &&
      ((previous >= "A" && previous <= "Z") || previousLowercase);
    if ((startsAcronymTail || startsWord || startsNumber) && !base.endsWith("-")) base += "-";
    base += current.toLowerCase();
  }

  let digitSplit = "";
  for (let i = 0; i < base.length; i++) {
    const current = base[i]!;
    digitSplit += current;
    const next = base[i + 1];
    if (current >= "0" && current <= "9" && next !== undefined && next >= "0" && next <= "9") {
      digitSplit += "-";
    }
  }

  let compactDimension = "";
  let splitDimension = "";
  for (let i = 0; i < base.length; i++) {
    const current = base[i]!;
    if (
      current >= "0" &&
      current <= "9" &&
      base[i + 1] === "x" &&
      base[i + 2] === "-" &&
      base[i + 3] !== undefined &&
      base[i + 3]! >= "0" &&
      base[i + 3]! <= "9"
    ) {
      compactDimension += `${current}x${base[i + 3]}`;
      splitDimension += `${current}-x-${base[i + 3]}`;
      i += 3;
    } else {
      compactDimension += current;
      splitDimension += current;
    }
  }
  return [...new Set([base, digitSplit, compactDimension, splitDimension])];
};

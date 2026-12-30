import { expect, test } from "bun:test";
import { capOf, keycapCss } from "./keycaps";

test("the key printed on a button is the shortest one, the first of equals", () => {
  expect(capOf(["Ctrl+Z", "U"])).toBe("U");
  expect(capOf(["↑", "W", "H"])).toBe("↑");
  expect(capOf([])).toBeUndefined();
});

test("keys that are quotes or backslashes stay inside their css string", () => {
  const css = keycapCss([["a.b", "\""], ["a.c", "\\"]]);
  expect(css).toContain(`content: "\\"" / ""`);
  expect(css).toContain(`content: "\\\\" / ""`);
});

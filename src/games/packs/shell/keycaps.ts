import { style } from "../../core/dom";
import type { CommandHub } from "./commands";

/** The one key worth printing: the shortest to read (the first of equals). */
export function capOf(keys: readonly string[]): string | undefined {
  return keys.reduce<string | undefined>((best, k) => (best === undefined || k.length < best.length ? k : best), undefined);
}

/**
 * Buttons labelled with words, by command. A button with an aria-label has a symbol or a digit on
 * its face, where a key would crowd it; one holding a `.k` shows its key itself. `data-keycap`
 * puts a command's key on something that isn't its button.
 */
const on = (id: string): string => {
  const q = JSON.stringify(id);
  return `button[data-command=${q}]:not([aria-label], :has(.k))::after, [data-keycap=${q}]::after`;
};

/** The empty alternative text keeps the key out of the button's spoken name. */
export function keycapCss(caps: readonly (readonly [id: string, key: string])[]): string {
  return `@media (any-hover: hover) {
:is(button[data-command], [data-keycap])::after { font: 11px var(--mono); margin-left: 6px; opacity: .65; white-space: nowrap; }
${caps.map(([id, key]) => `${on(id)} { content: ${JSON.stringify(key)} / ""; }`).join("\n")}
}`;
}

/** Print each command's current key on its buttons, wherever they are, on devices with a mouse (so likely a keyboard). */
export function installKeycaps(hub: CommandHub, signal: AbortSignal): void {
  const update = () => style("keycaps", keycapCss(hub.all().flatMap((c) => {
    const key = capOf(hub.keysFor(c.id));
    return key ? [[c.id, key] as const] : [];
  })));
  hub.addEventListener("refresh", update, { signal });
  update();
}

import {
  type PaletteTextColor,
  type TypographySize,
  type TypographyVariant,
} from "@mlaursen/wc";
import { html, LitElement, type TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";

const isMac = /mac|iphone|ipad/i.test(
  // @ts-expect-error userAgentData isn't globally available yet
  navigator.userAgentData?.platform ?? navigator.platform,
);

@customElement("shortcut-keys")
export class ShortcutKeys extends LitElement {
  static isMac = isMac;

  @property({ type: Boolean, attribute: "is-mac" })
  isMac = ShortcutKeys.isMac;

  @property()
  color: PaletteTextColor = "on-surface-variant";

  @property()
  size: TypographySize = "large";

  @property()
  variant: TypographyVariant = "label";

  @property()
  keys: string = "";

  override render(): TemplateResult {
    const replacement = this.isMac
      ? html`<slot name="command">⌘</slot>`
      : "Ctrl";
    const keys = this.keys
      .split("+")
      .map((key) => (key === "mod" ? replacement : key));

    return html`<mwc-typography
      color=${this.color}
      variant=${this.variant}
      size=${this.size}
      style="display: inline-flex; align-items: center;"
      >${repeat(keys, (key, i) => html`<kbd style="display: inline-flex; align-items: center;">${key}</kbd>${i < keys.length - 1 ? "+" : ""}`)}</mwc-typography
    >`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "shortcut-keys": ShortcutKeys;
  }
}

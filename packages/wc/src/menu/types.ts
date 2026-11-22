import type { OverridableStringUnion } from "@mlaursen/utils";

import type { AnimateElementMap } from "../animations/types.js";
import type {
  PopoverInitiator,
  PopoverProperties,
  PopoverType,
} from "../popover/types.js";

export interface MenuExampleOverrides {}
export type DefaultMenuExample = "a" | "b";
export type MenuExample = OverridableStringUnion<
  DefaultMenuExample,
  MenuExampleOverrides
>;

export type AnimateMenuElementMap = AnimateElementMap<
  "popover" | "menu" | "items"
>;

export interface RenderMenuOptions {
  ariaLabel?: string;

  /** @defaultValue `"menu"` */
  role?: "menu" | "listbox";

  /** @defaultValue `-1` */
  tabIndex?: number;
}

export interface MenuProperties extends PopoverProperties {
  /**
   * This is recommended for accessibility and should be a label describing the
   * menu.
   *
   * i.e. `"Settings"`, `'Actions for "Item 1"'`
   *
   * Cannot use `aria-labelledby` here since it cannot cross shadow root
   * boundaries.
   */
  label?: string;

  /**
   * @defaultValue `"auto"`
   * @override
   */
  popoverType: PopoverType;

  /**
   * @defaultValue `"click"`
   * @override
   */
  popoverTargetInitiator: PopoverInitiator;

  /**
   * Set to `true` to render a horizontal menu instead of vertical.
   *
   * @defaultValue `false`
   */
  horizontal: boolean;

  /**
   * Set to `true` to prevent the rest of the page from scrolling while the
   * menu is open.
   *
   * @defaultValue `false`
   */
  scrollLock: boolean;
}

export type CloseMenuReason = "escape" | "popover-toggle" | "click" | "unknown";

export interface CloseMenuEventInit {
  reason: CloseMenuReason;
  initiator: HTMLElement;
}

export interface CloseMenuEventDetail extends CloseMenuEventInit {
  closePath: HTMLElement[];
}

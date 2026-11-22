import type { OverridableStringUnion } from "@mlaursen/utils";

import type { ListItemProperties } from "../list-item/types.js";

export interface MenuItemExampleOverrides {}
export type DefaultMenuItemExample = "a" | "b";
export type MenuItemExample = OverridableStringUnion<
  DefaultMenuItemExample,
  MenuItemExampleOverrides
>;

export interface MenuItemProperties extends ListItemProperties {
  /**
   * @defaultValue `false`
   */
  keepOpen: boolean;

  /**
   * @defaultValue `false`
   */
  menuToggle: boolean;
}

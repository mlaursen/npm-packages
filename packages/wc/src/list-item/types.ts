import type { OverridableStringUnion } from "@mlaursen/utils";

import type {
  InteractionDirection,
  InteractionProperties,
} from "../interaction/types.js";
import type { PassThroughLinkProperties } from "../link/types.js";
import type { DefaultComponentShape, DefaultComponentSize } from "../types.js";

export interface ListItemSizeOverrides {}
export type DefaultListItemSize = DefaultComponentSize | "auto";
export type ListItemSize = OverridableStringUnion<
  DefaultListItemSize,
  ListItemSizeOverrides
>;

export interface ListItemShapeOverrides {}
export type DefaultListItemShape = DefaultComponentShape;
export type ListItemShape = OverridableStringUnion<
  DefaultListItemShape,
  ListItemShapeOverrides
>;

export interface ListItemAlignOverrides {}
export type DefaultListItemAlign = "start" | "center" | "end";
export type ListItemAlign = OverridableStringUnion<
  DefaultListItemAlign,
  ListItemAlignOverrides
>;

export interface ListItemAlignStartAdornmentOverrides {}
export type DefaultListItemAlignStartAdornment = ListItemAlign;
export type ListItemAlignStartAdornment = OverridableStringUnion<
  DefaultListItemAlignStartAdornment,
  ListItemAlignStartAdornmentOverrides
>;

export interface ListItemAlignEndAdornmentOverrides {}
export type DefaultListItemAlignEndAdornment = ListItemAlign;
export type ListItemAlignEndAdornment = OverridableStringUnion<
  DefaultListItemAlignEndAdornment,
  ListItemAlignEndAdornmentOverrides
>;

export interface ListItemProperties
  extends PassThroughLinkProperties, InteractionProperties {
  /**
   * @defaultValue `"auto"`
   */
  size: ListItemSize;

  /**
   * @defaultValue `"round"`
   */
  shape: ListItemShape;

  /**
   * Override to be inward since list item normally appear in a scrollable list
   * which will cut off the focus state.
   *
   * @override
   * @defaultValue `"inward"`
   */
  interaction: InteractionDirection;

  /**
   * @defaultValue `false`
   */
  selected: boolean;

  /**
   * @defaultValue `null`
   */
  align: ListItemAlign | null;

  /**
   * @defaultValue `null`
   */
  alignStartAdornment: ListItemAlignStartAdornment | null;

  /**
   * @defaultValue `null`
   */
  alignEndAdornment: ListItemAlignEndAdornment | null;
}

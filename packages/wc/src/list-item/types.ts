import type { OverridableStringUnion } from "@mlaursen/utils";

import type {
  InteractionDirection,
  InteractionProperties,
} from "../interaction/types.js";
import type { PassThroughLinkProperties } from "../link/types.js";
import type { DefaultComponentShape } from "../types.js";

export interface ListItemShapeOverrides {}
export type DefaultListItemShape = DefaultComponentShape;
export type ListItemShape = OverridableStringUnion<
  DefaultListItemShape,
  ListItemShapeOverrides
>;

export interface ListItemProperties
  extends PassThroughLinkProperties, InteractionProperties {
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
}

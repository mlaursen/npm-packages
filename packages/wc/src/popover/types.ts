import type { OverridableStringUnion } from "@mlaursen/utils";
import type { TemplateResult } from "lit";
import type { DirectiveResult } from "lit/async-directive.js";
import type { ClassMapDirective } from "lit/directives/class-map.js";
import type { StyleMapDirective } from "lit/directives/style-map.js";

import type {
  AnimateElementMap,
  GetAnimationMap,
  OpenCloseAnimatedElementProperties,
} from "../animations/types.js";
import type { ElevationProperties } from "../elevation/types.js";
import type { CSSPoint } from "../types.js";

export interface PopoverPlacementOverrides {}

/**
 * ```
 *              inline-start       inline-center      inline-end
 *             ┌──────────────────┬──────────────────┬──────────────────┐
 *             │                  │                  │                  │
 * block-start │      start       │   start-center   │    start-end     │
 *             │                  │                  │                  │
 *             ├──────────────────┼──────────────────┼──────────────────┤
 *             │                  │ ┌──────────────┐ │                  │
 *             │                  │ │    anchor    │ │                  │
 * block-center│   center-start   │ │   (center)   │ │    center-end    │
 *             │                  │ └──────────────┘ │                  │
 *             ├──────────────────┼──────────────────┼──────────────────┤
 *             │                  │                  │                  │
 * block-end   │    end-start     │    end-center    │       end        │
 *             │                  │                  │                  │
 *             └──────────────────┴──────────────────┴──────────────────┘
 * ```
 *
 * Span placements sit beside the anchor and cover its row plus one adjacent
 * row, so the popover's edge lines up with the anchor's edge.
 *
 * `span-bottom-*`: aligned with the anchor's top, grows downward.
 * ```
 *              inline-start       inline-center      inline-end
 *             ┌──────────────────┬──────────────────┬──────────────────┐
 *             │                  │                  │                  │
 * block-start │                  │                  │                  │
 *             │                  │                  │                  │
 *             ├──────────────────┼──────────────────┼──────────────────┤
 *             │ span-bottom-left │ ┌──────────────┐ │ span-bottom-right│
 *             │                  │ │    anchor    │ │                  │
 *             │                  │ └──────────────┘ │                  │
 *             │                  ├──────────────────┤                  │
 *             │                  │                  │                  │
 * block-end   │                  │                  │                  │
 *             │                  │                  │                  │
 *             └──────────────────┴──────────────────┴──────────────────┘
 * ```
 *
 * `span-top-*`: aligned with the anchor's bottom, grows upward.
 * ```
 *              inline-start       inline-center      inline-end
 *             ┌──────────────────┬──────────────────┬──────────────────┐
 *             │ span-top-left    │                  │ span-top-right   │
 * block-start │                  │                  │                  │
 *             │                  │                  │                  │
 *             │                  ├──────────────────┤                  │
 *             │                  │ ┌──────────────┐ │                  │
 *             │                  │ │    anchor    │ │                  │
 *             │                  │ └──────────────┘ │                  │
 *             ├──────────────────┼──────────────────┼──────────────────┤
 *             │                  │                  │                  │
 * block-end   │                  │                  │                  │
 *             │                  │                  │                  │
 *             └──────────────────┴──────────────────┴──────────────────┘
 * ```
 */
export type DefaultPopoverPlacement =
  | "start"
  | "start-center"
  | "start-end"
  | "span-bottom-left"
  | "span-top-left"
  | "center-start"
  | "center"
  | "center-end"
  | "span-bottom-right"
  | "span-top-right"
  | "end-start"
  | "end-center"
  | "end";
/** @see DefaultPopoverPlacement */
export type PopoverPlacement = OverridableStringUnion<
  DefaultPopoverPlacement,
  PopoverPlacementOverrides
>;

export type PopoverType = "auto" | "hint" | "manual" | (string & {});
export type PopoverInitiator =
  | "all"
  | "focus"
  | "hover"
  | "click"
  | "no-click"
  | "no-focus"
  | "no-hover";
export type PopoverInitiatorAction = "focus" | "hover" | "click" | "force";

export type AnimatePopoverElementMap = AnimateElementMap<"popover" | "content">;

export interface PopoverStateProperties {
  /**
   * This will be `true` when the `<slot name="popover-arrow">` has at least
   * one element.
   *
   * @readonly
   */
  _hasPopoverArrow: boolean;

  /**
   * This will be `true` when the `<slot name="popover-target">` has at least
   * one element.
   *
   * @readonly
   */
  _hasPopoverTarget: boolean;

  /**
   * This will be `true` when the `<slot name="context-menu-target">` has at
   * least one element.
   *
   * @readonly
   */
  _hasContextMenuTarget: boolean;
}

export interface PopoverQueriedElements {
  /**
   * Convenience query element for the popover itself. Used for the
   * {@link showPopover} and {@link hidePopover}.
   *
   * @sealed
   */
  _popover?: HTMLSpanElement;

  /**
   * Convenience query for the `<div id="popover-content">`. Used for
   * animations.
   *
   * @sealed
   */
  _popoverContent?: HTMLDivElement;

  /**
   * This is mostly used internally to handle click events on the popover
   * target.
   *
   * @sealed
   */
  _popoverTarget?: HTMLSlotElement;
}

export interface PopoverOverridableMethods {
  /**
   * This can be used to override how the popover arrow element is rendered.
   *
   * @sealed
   */
  renderPopoverArrow(content?: TemplateResult): TemplateResult;

  /**
   * This can be used to override how the popover arrow element is rendered.
   *
   * @sealed
   */
  renderPopoverTarget(content?: TemplateResult): TemplateResult;

  /**
   * This can be used to insert a context-menu-target slot into the element.
   *
   * @sealed
   */
  renderContextMenuTarget(): TemplateResult;

  /**
   * This can be used to disable the popover event listeners if needed. The
   * default behavior is just `this._hasPopoverTarget` but might be useful
   * to check if content exists as well.
   *
   * @sealed
   */
  isPopoverTargetEnabled(): boolean;

  /**
   * This can be used to add additional checks to see if the popover can be
   * opened like checking if the popover target is overflow. The default
   * implementation is:
   * `!!this.popoverType && !!this._popoverTarget && !this.open`
   *
   * @sealed
   */
  isPopoverTargetOpenable(): boolean;

  /**
   * This can be used to add additional checks to see if the popover can be
   * closed. The default implementation is:
   * `!!this.popoverType && !!this._popoverTarget && this.open`
   *
   * @sealed
   */
  isPopoverTargetClosable(): boolean;

  /**
   * This is only required if using the `context-menu-target` slot to position
   * the popover
   */
  popoverStyleMap(): DirectiveResult<typeof StyleMapDirective>;

  /**
   * This is only required if using the `context-menu-target` slot to position
   * the popover
   */
  popoverClassMap(): DirectiveResult<typeof ClassMapDirective>;
}

export interface PopoverProperties
  extends OpenCloseAnimatedElementProperties, ElevationProperties {
  /**
   * @see PopoverPlacement
   * @defaultValue `"end-center"`
   */
  placement: PopoverPlacement;

  /**
   * Set this to `true` if the popover should also set the popover area styles
   * which is useful when there is a popover target.
   *
   * @defaultValue `false`
   */
  popoverArea: boolean;

  /**
   * Set to true to render an arrow from the popover to the target element.
   * This will also be `true` if a `slot="popover-arrow"` was provided.
   *
   * @defaultValue `false`
   */
  popoverArrow: boolean;

  /**
   * The popover will only be enabled if this property is defined.
   *
   * @see {@link HTMLElement.popover}
   * @defaultValue `null`
   */
  popoverType: PopoverType | null;

  /**
   * @defaultValue `"all"`
   */
  popoverTargetInitiator: PopoverInitiator;

  /**
   * An optional override for how long (in ms) to focus or hover the popover
   * target before showing the popover.
   *
   * @see {@link hoverDelay} for hover only override
   * @see {@link focusDelay} for focus only override
   *
   * @defaultValue `0`
   */
  showDelay?: number;

  /**
   * An optional override for how long (in ms) the popover target must not
   * have focus or hover before hiding the popover.
   *
   * @defaultValue `0`
   */
  hideDelay?: number;

  /**
   * An optional override for how long (in ms) to hover the popover target
   * before showing the popover.
   */
  hoverDelay?: number;

  /**
   * An optional override for how long (in ms) to focus the popover target
   * before showing the popover.
   */
  focusDelay?: number;

  /**
   * This can be used to override the animation used when showing the popover.
   * The default animation is a simple opacity transition that can be
   * customized using the following custom properties:
   * - `--mwc-popover-closed-opacity` - defaults to `0`
   * - `--mwc-popover-closed-transform` - defaults to `scale(1)`
   * - `--mwc-popover-open-opacity` - defaults to `1`
   * - `--mwc-popover-open-transform` - defaults to `scale(1)`
   *
   * @virtual
   */
  getShowPopoverAnimation: GetAnimationMap<AnimatePopoverElementMap>;

  /**
   * This can be used to override the animation used when hiding the popover.
   * The default animation is a simple opacity transition that can be
   * customized using the following custom properties:
   * - `--mwc-popover-closed-opacity` - defaults to `0`
   * - `--mwc-popover-closed-transform` - defaults to `scale(1)`
   * - `--mwc-popover-open-opacity` - defaults to `1`
   * - `--mwc-popover-open-transform` - defaults to `scale(1)`
   *
   * @virtual
   */
  getHidePopoverAnimation: GetAnimationMap<AnimatePopoverElementMap>;

  /**
   * This can be used to manually set the popover position. This is used
   * internally for the context menu behavior.
   */
  setPopoverPosition(position: Readonly<CSSPoint> | null): void;
}

export interface PopoverElementProperties
  extends
    PopoverProperties,
    PopoverQueriedElements,
    PopoverStateProperties,
    PopoverOverridableMethods {}

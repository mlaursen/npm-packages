import type {
  PopoverInitiator,
  PopoverProperties,
  PopoverType,
} from "../popover/types.js";

export interface TooltipProperties extends PopoverProperties {
  /**
   * @defaultValue `"hint"`
   * @see {@link PopoverTargetProperties.popoverType}
   */
  popoverType: PopoverType;

  /**
   * @defaultValue `"no-click"`
   * @see {@link PopoverTargetProperties.popoverTargetInitiator}
   */
  popoverTargetInitiator: PopoverInitiator;

  /**
   * Set this to `true` to only show the tooltip when the content is overflown.
   *
   * @defaultValue `false`
   */
  overflowOnly: boolean;
}

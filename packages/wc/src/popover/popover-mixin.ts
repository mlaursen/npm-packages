import type { PropertyValues, TemplateResult } from "lit";
import { html } from "lit";
import type { DirectiveResult } from "lit/async-directive.js";
import { property, query, state } from "lit/decorators.js";
import { classMap, type ClassMapDirective } from "lit/directives/class-map.js";
import { styleMap, type StyleMapDirective } from "lit/directives/style-map.js";

import { OpenCloseAnimateMixin } from "../animations/open-close-animate-mixin.js";
import type {
  AnimationList,
  AnimationOptions,
  BaseAnimationOptions,
  GetAnimationMap,
} from "../animations/types.js";
import { ElevationMixin } from "../elevation/elevation-mixin.js";
import type {
  CSSPoint,
  StylableLitElement,
  StyledLitElementWithProperties,
} from "../types.js";
import { mergeStyles } from "../utils/mergeStyles.js";
import { isSlotted } from "../utils/slots.js";
import { getVarName } from "../utils/tokens.js";
import {
  DEFAULT_HIDE_POPOVER_ANIMATION,
  DEFAULT_SHOW_POPOVER_ANIMATION,
} from "./constants.js";
import styles from "./popover-styles.js";
import type {
  AnimatePopoverElementMap,
  PopoverElementProperties,
  PopoverInitiator,
  PopoverInitiatorAction,
  PopoverPlacement,
  PopoverType,
} from "./types.js";

/**
 * This mixin can be used to position an element using the popover placement
 * API. This requires an element with
 * `part="popover" popover="${this.popoverType}" class="popover"` to work.
 *
 * @example Main Example
```html
  protected override render(): TemplateResult {
    return html`
      ${this.renderPopoverTarget()}
      <div
        part="popover"
        style=${this.popoverStyleMap()}
        class=${this.popoverClassMap()}
        popover=${this.popoverType}
      >
        <div part="popover-content" class="popover-content elevation">
          <slot></slot>
        </div>
        ${this.renderPopoverArrow()}
      </div>
    `;
  }
```
 *
 * @csspart popover - This part can be used for customizing the popover when
 * available. This is the element that is positioned within the viewport or
 * related to a `popover-target`.
 * @csspart popover-arrow - This part can be used for customizing the popover
 * arrow when available.
 */
export function PopoverMixin<T extends StylableLitElement>(
  Base: T,
): StyledLitElementWithProperties<PopoverElementProperties, T> {
  const BaseStyled = OpenCloseAnimateMixin(ElevationMixin(Base));
  class PopoverElement extends BaseStyled implements PopoverElementProperties {
    static override styles = mergeStyles(BaseStyled, styles);

    @property()
    placement: PopoverPlacement = "end-center";

    @property({ type: Boolean, attribute: "popover-arrow" })
    popoverArrow = false;

    @property({ type: Boolean, attribute: "popover-area" })
    popoverArea = false;

    @property({ reflect: true, attribute: "popover-type" })
    popoverType: PopoverType | null = null;

    @property({ attribute: "popover-initiator" })
    popoverTargetInitiator: PopoverInitiator = "all";

    @property({ type: Number, attribute: "show-delay" })
    showDelay?: number;

    @property({ type: Number, attribute: "hide-delay" })
    hideDelay?: number;

    @property({ type: Number, attribute: "hover-delay" })
    hoverDelay?: number;

    @property({ type: Number, attribute: "focus-delay" })
    focusDelay?: number;

    @state()
    _point: Readonly<CSSPoint> | null = null;

    @state()
    _hasPopoverArrow = false;

    @state()
    _hasPopoverTarget = false;

    @state()
    _hasContextMenuTarget = false;

    @query("[popover]")
    _popover?: HTMLDivElement;

    @query(".popover-content")
    _popoverContent?: HTMLDivElement;

    @query("slot[name=popover-target]")
    _popoverTarget?: HTMLSlotElement;

    #closing = false;
    #initiator: PopoverInitiatorAction | null = null;
    #targetTimeout: ReturnType<typeof globalThis.setTimeout> | undefined;

    getShowPopoverAnimation: GetAnimationMap<AnimatePopoverElementMap> = () =>
      DEFAULT_SHOW_POPOVER_ANIMATION;
    getHidePopoverAnimation: GetAnimationMap<AnimatePopoverElementMap> = () =>
      DEFAULT_HIDE_POPOVER_ANIMATION;

    override _getAnimations(options: AnimationOptions): AnimationList {
      const { animate = true, opening } = options;
      if (!animate) {
        return [];
      }

      const getDefault = opening
        ? this.getShowPopoverAnimation
        : this.getHidePopoverAnimation;
      const { popover, content } = animate === true ? getDefault() : animate();

      return [
        [this._popover, popover],
        [this._popoverContent, content],
      ];
    }

    override firstUpdated(changed: PropertyValues): void {
      super.firstUpdated(changed);

      this.#bindPopoverHandlers(true);
    }

    protected override willUpdate(changed: PropertyValues): void {
      super.willUpdate(changed);

      if (changed.has("_hasPopoverTarget")) {
        this.popoverArea = this._hasPopoverTarget;
      }
    }

    override updated(changed: PropertyValues): void {
      super.updated(changed);

      if (changed.has("_hasPopoverTarget")) {
        this.#bindTargetHandlers(this.isPopoverTargetEnabled());
      }

      if (
        !changed.has("popoverType") &&
        !changed.has("popoverArea") &&
        !changed.has("popoverArrow") &&
        !changed.has("popoverInitiator") &&
        !changed.has("placement")
      ) {
        return;
      }

      // only reflect the popover attributes if popoverType was defined. This
      // helps for the `dialog` component which can opt-in to the popover API
      if (this.hasAttribute("popover-type")) {
        this.toggleAttribute("popover-area", this.popoverArea);
        this.toggleAttribute("popover-arrow", this.popoverArrow);
        this.setAttribute("popover-initiator", this.popoverTargetInitiator);
        this.setAttribute("placement", this.placement);
      } else {
        this.removeAttribute("popover-area");
        this.removeAttribute("popover-arrow");
        this.removeAttribute("popover-initiator");
        this.removeAttribute("placement");
      }
    }

    override disconnectedCallback(): void {
      super.disconnectedCallback();

      this.#bindPopoverHandlers(false);
      this.#bindTargetHandlers(false);
      this.#clearTargetTimeout();
    }

    renderPopoverArrow(content?: TemplateResult): TemplateResult {
      return html`<div
          part="popover-arrow"
          class="popover-arrow"
          ?hidden=${this._hasPopoverArrow || !this.popoverArrow}
        ></div>
        <slot
          name="popover-arrow"
          @slotchange=${this.#handlePopoverArrowSlotChange}
          ?hidden=${!this._hasPopoverArrow}
          >${content}</slot
        >`;
    }

    renderPopoverTarget(content?: TemplateResult): TemplateResult {
      return html`
        <slot
          @click=${this.handlePopoverTargetClick}
          name="popover-target"
          @slotchange=${this.#handlePopoverTargetSlotChange}
          >${content}</slot
        >
      `;
    }

    renderContextMenuTarget(): TemplateResult {
      return html`<slot
        name="context-menu-target"
        ?hidden=${!this._hasContextMenuTarget}
        @slotchange=${this.#handleContextMenuSlotChange}
        @contextmenu=${this.#handleContextMenu}
      ></slot>`;
    }

    override showPopover(): void {
      this.show();
    }

    override _showElement(): void {
      this._popover?.showPopover();

      super._showElement();
    }

    override _isOpenable(): boolean {
      return !this.open || !this._popover?.matches(":popover-open");
    }

    isPopoverTargetEnabled(): boolean {
      return this._hasPopoverTarget;
    }

    isPopoverTargetOpenable(): boolean {
      return !!this.popoverType && !!this._popoverTarget && !this.open;
    }

    isPopoverTargetClosable(): boolean {
      return !!this.popoverType && !!this._popoverTarget && this.open;
    }

    override _isClosable(): boolean {
      return this.open && !!this._popover;
    }

    override _onBeforeClose(options: BaseAnimationOptions): void {
      super._onBeforeClose(options);

      this.#closing = true;
    }

    override hidePopover(): void {
      this.close();
    }

    override _closeElement(): void {
      this._popover?.hidePopover();

      super._closeElement();
    }

    #isInitiatorPrevented = (
      initiator: Exclude<PopoverInitiatorAction, "force">,
    ): boolean => {
      switch (this.popoverTargetInitiator) {
        case "all":
          return false;
        case "focus":
          return initiator !== "focus";
        case "hover":
          return initiator !== "hover";
        case "click":
          return initiator !== "click";
        case "no-click":
          return initiator === "click";
        case "no-focus":
          return initiator === "focus";
        case "no-hover":
          return initiator === "hover";
        default:
          // shouldn't be possible
          return true;
      }
    };

    #bindPopoverHandlers(add: boolean): void {
      const popover = this._popover;
      if (!popover) {
        return;
      }

      if (add) {
        popover.addEventListener("toggle", this.#handleToggle);
        popover.addEventListener("beforetoggle", this.#handleBeforeToggle);
      } else {
        popover.removeEventListener("toggle", this.#handleToggle);
        popover.removeEventListener("beforetoggle", this.#handleBeforeToggle);
      }
    }

    #handleToggle = (event: ToggleEvent): void => {
      if (event.newState === "closed") {
        this.#closing = false;
        this.#initiator = null;
        this.#clearTargetTimeout();
      }
    };

    #handleBeforeToggle = (event: ToggleEvent): void => {
      // If the `popoverType` is set to `"hint"` and the browser closes the
      // popover due to one of the other interactions, the normal close
      // animation would not occur so capture that flow and animate.
      if (event.newState === "closed" && !this.#closing && !this.closing) {
        this.#closing = true;
        this.close();
      }
    };

    #clearTargetTimeout(): void {
      globalThis.clearTimeout(this.#targetTimeout);
    }

    #showPopover(initiator: PopoverInitiatorAction): void {
      if (!this.isPopoverTargetOpenable()) {
        return;
      }

      if (initiator === "force") {
        this.#initiator = initiator;
        this.#clearTargetTimeout();
        this.showPopover();
        return;
      }

      if (this.#initiator || this.#isInitiatorPrevented(initiator)) {
        return;
      }

      let delay = this.showDelay ?? 0;
      if (initiator === "focus" && typeof this.focusDelay === "number") {
        delay = this.focusDelay;
      } else if (initiator === "hover" && typeof this.hoverDelay === "number") {
        delay = this.hoverDelay;
      }

      delay = Math.max(0, delay);

      this.#initiator = initiator;
      this.#clearTargetTimeout();
      this.#targetTimeout = globalThis.setTimeout(() => {
        this.showPopover();
      }, delay);
    }

    #hidePopover(initiator: PopoverInitiatorAction): void {
      if (!this.isPopoverTargetClosable()) {
        return;
      }

      if (initiator === "force") {
        this.hidePopover();
        return;
      }

      if (this.#initiator !== initiator) {
        return;
      }

      this.#clearTargetTimeout();
      this.#targetTimeout = globalThis.setTimeout(
        () => {
          this.hidePopover();
        },
        Math.max(this.hideDelay ?? 0),
      );
    }

    #bindTargetHandlers(add: boolean): void {
      if (add) {
        this.addEventListener("pointerenter", this.#handleMouseEnter);
        this.addEventListener("pointerleave", this.#handleMouseLeave);
        // NOTE: have to use focusin/focusout since it bubbles and is composed
        this.addEventListener("focusin", this.#handleFocus);
        this.addEventListener("focusout", this.#handleBlur);

        this._popoverTarget?.addEventListener(
          "click",
          this.handlePopoverTargetClick,
        );
      } else {
        this.removeEventListener("pointerenter", this.#handleMouseEnter);
        this.removeEventListener("pointerleave", this.#handleMouseLeave);
        this.removeEventListener("focusin", this.#handleFocus);
        this.removeEventListener("focusout", this.#handleBlur);

        this._popoverTarget?.removeEventListener(
          "click",
          this.handlePopoverTargetClick,
        );
      }
    }

    #handleMouseEnter(event: PointerEvent): void {
      if (event.pointerType === "touch") {
        return;
      }

      this.#showPopover("hover");
    }

    #handleMouseLeave(event: PointerEvent): void {
      if (event.pointerType === "touch") {
        return;
      }

      this.#hidePopover("hover");
    }

    #handleFocus(event: FocusEvent): void {
      const target = event.composedPath()[0];
      // only show when the user is focusing via keyboard
      if (target instanceof HTMLElement && target.matches(":focus-visible")) {
        this.#showPopover("focus");
      }
    }

    #handleBlur(event: FocusEvent): void {
      // allow the popover to gain focus without closing
      if (
        event.relatedTarget instanceof HTMLElement &&
        this.contains(event.relatedTarget)
      ) {
        return;
      }

      this.#hidePopover("focus");
    }

    handlePopoverTargetClick = (event: Event): void => {
      const eventTarget = event.target;
      if (
        this.#isInitiatorPrevented("click") ||
        !this._popoverTarget ||
        !this._hasPopoverTarget ||
        !(eventTarget instanceof Node)
      ) {
        return;
      }

      const elements = this._popoverTarget.assignedElements();
      if (!elements.some((element) => element.contains(eventTarget))) {
        return;
      }

      if (this.#initiator) {
        this.#hidePopover("click");
      } else {
        this.#showPopover("click");
      }
    };

    #handlePopoverArrowSlotChange(event: Event): void {
      this._hasPopoverArrow = isSlotted(event);
    }

    #handlePopoverTargetSlotChange(event: Event): void {
      this._hasPopoverTarget = isSlotted(event);
    }

    setPopoverPosition(point: Readonly<CSSPoint> | null): void {
      this._point = point;
    }

    popoverStyleMap(): DirectiveResult<typeof StyleMapDirective> {
      let x: string | undefined;
      let y: string | undefined;
      if (this._point) {
        x =
          typeof this._point.x === "number"
            ? `${this._point.x}px`
            : this._point.x;
        y =
          typeof this._point.y === "number"
            ? `${this._point.y}px`
            : this._point.y;
      }
      return styleMap({
        [getVarName("popover.x")]: x,
        [getVarName("popover.y")]: y,
      });
    }

    popoverClassMap(): DirectiveResult<typeof ClassMapDirective> {
      return classMap({
        popover: true,
        manual: !!this._point,
      });
    }

    #handleContextMenu(event: MouseEvent): void {
      event.preventDefault();

      this.setPopoverPosition({ x: event.clientX, y: event.clientY });
      this.show();
    }

    #handleContextMenuSlotChange(event: Event): void {
      this._hasContextMenuTarget = isSlotted(event);
    }
  }

  return PopoverElement;
}

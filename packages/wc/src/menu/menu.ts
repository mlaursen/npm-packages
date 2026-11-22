import {
  LitElement,
  html,
  type PropertyValues,
  type TemplateResult,
} from "lit";
import { property, queryAssignedElements } from "lit/decorators.js";
import { ifDefined } from "lit/directives/if-defined.js";

import type {
  AnimationList,
  AnimationOptions,
  GetAnimationMap,
} from "../animations/types.js";
import { FocusController } from "../focus-controller/focus-controller.js";
import { getFocusableElements, isFocusable } from "../focus/utils.js";
import { PopoverMixin } from "../popover/popover-mixin.js";
import type { PopoverInitiator, PopoverType } from "../popover/types.js";
import { ScrollLockMixin } from "../scroll-lock/scroll-lock-mixin.js";
import { mergeStyles } from "../utils/mergeStyles.js";
import {
  DEFAULT_MENU_CLOSE_ANIMATION,
  DEFAULT_MENU_OPEN_ANIMATION,
} from "./constants.js";
import type { CloseMenuEvent } from "./events.js";
import styles from "./menu-styles.js";
import type {
  AnimateMenuElementMap,
  MenuProperties,
  RenderMenuOptions,
} from "./types.js";

const BaseStyledMenu = ScrollLockMixin(PopoverMixin(LitElement));

/**
 * @see PopoverMixin for additional configuration options
 *
 * @csspart menu - This part can be used for customizing the menu styling.
 *
 * @slot - The default slot
 * @slot menu - An optional slot that can be used to override the default menu
 * styling and behavior. This element **must** manually add `role="menu"` with
 * a `tabindex` it it should still act like a menu.
 */
export class Menu extends BaseStyledMenu implements MenuProperties {
  static override styles = mergeStyles(BaseStyledMenu, styles);
  static readonly elementName: string = "mwc-menu";

  override popoverType: PopoverType = "auto";
  override popoverTargetInitiator: PopoverInitiator = "click";

  @property()
  label?: string;

  @property({ type: Boolean })
  horizontal = false;

  @property({ type: Boolean, attribute: "scroll-lock" })
  scrollLock = false;

  @queryAssignedElements({ flatten: true })
  items?: HTMLElement[];

  #focusController: FocusController;
  #getFocusableElements = (): readonly HTMLElement[] => {
    const elements: HTMLElement[] = [];
    for (const item of this.items ?? []) {
      if (isFocusable(item, true)) {
        elements.push(item);
      } else {
        const children = getFocusableElements({
          root: item,
          programmatic: true,
        });
        elements.push(...children);
      }
    }

    return elements;
  };

  getOpenAnimation: GetAnimationMap<AnimateMenuElementMap> = () =>
    DEFAULT_MENU_OPEN_ANIMATION;
  getCloseAnimation: GetAnimationMap<AnimateMenuElementMap> = () =>
    DEFAULT_MENU_CLOSE_ANIMATION;

  override _getAnimations(options: AnimationOptions): AnimationList {
    const { animate = true, opening } = options;
    if (!animate) {
      return [];
    }

    const getDefault = opening ? this.getOpenAnimation : this.getCloseAnimation;
    const { popover, menu } = animate === true ? getDefault() : animate();
    if (this._popoverContent) {
      const height = this._popoverContent.offsetHeight;
      this._popoverContent.style.setProperty("--_height", `${height}px`);
    }

    return [
      [this._popover, popover],
      [this._popoverContent, menu],
    ];
  }

  constructor() {
    super();

    this.#focusController = new FocusController({
      isRTL: () => globalThis.getComputedStyle(this).direction === "rtl",
      isHorizontal: () => this.horizontal,
      getFocusableElements: this.#getFocusableElements,
    });
  }

  override connectedCallback(): void {
    super.connectedCallback();

    // NOTE: this is attached to the :host element so that it also captures the
    // `popover-target` triggering close menu.
    this.addEventListener("close-menu", this.#closeMenu);
  }

  protected override updated(changed: PropertyValues): void {
    super.updated(changed);

    if (changed.has("open") || changed.has("scrollLock")) {
      this._scrollLock(this.open && this.scrollLock);
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();

    this.removeEventListener("close-menu", this.#closeMenu);
  }

  override render(): TemplateResult {
    return html`${this.renderPopoverTarget()}${this.renderContextMenuTarget()}${this.renderMenu()}`;
  }

  renderMenu(options: RenderMenuOptions = {}): TemplateResult {
    const { ariaLabel = this.label, role = "menu", tabIndex = -1 } = options;
    const orientation = this.horizontal ? "horizontal" : undefined;

    return html`
      <div
        part="popover"
        popover=${this.popoverType}
        style=${this.popoverStyleMap()}
        class=${this.popoverClassMap()}
        @keydown=${this.#focusController.handleKeyDown}
      >
        <slot name="menu">
          <div
            aria-label=${ifDefined(ariaLabel)}
            aria-orientation=${ifDefined(orientation)}
            part="menu"
            class="menu elevation popover-content"
            role=${role}
            tabindex=${tabIndex}
          >
            <slot @slotchange=${this.#handleSlotChange}></slot>
          </div>
        </slot>
      </div>
    `;
  }

  override _showElement(): void {
    this.#focusController.capturePreviousFocus();
    super._showElement();

    this.#focusController.rebuild();
    this.#focusController.focusFirst();
  }

  override _closeElement(): void {
    super._closeElement();

    this.#focusController.refocusPreviousFocus();
  }

  #closeMenu(_event: CloseMenuEvent): void {
    this.close();
  }

  #handleSlotChange(): void {
    if (this.open) {
      this.#focusController.rebuild(true);
    }
  }
}

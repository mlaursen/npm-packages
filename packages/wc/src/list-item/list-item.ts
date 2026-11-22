import { spread } from "@open-wc/lit-helpers";
import { LitElement, html, type TemplateResult } from "lit";
import { property, state } from "lit/decorators.js";
import { ifDefined } from "lit/directives/if-defined.js";

import { InteractionMixin } from "../interaction/interaction-mixin.js";
import type { InteractionDirection } from "../interaction/types.js";
import { InternalsMixin } from "../internals-mixin/internals-mixin.js";
import { PASS_THROUGH_LINK_PROPS } from "../link/constants.js";
import { handleKeyboardClickEvent } from "../utils/keyboard.js";
import { isSlotted } from "../utils/slots.js";
import styles from "./list-item-styles.js";
import type {
  ListItemAlign,
  ListItemAlignEndAdornment,
  ListItemAlignStartAdornment,
  ListItemProperties,
  ListItemShape,
  ListItemSize,
} from "./types.js";

const BaseListItem = InteractionMixin(InternalsMixin(LitElement), true);

/**
 * The `ListItem` should not be used directly. Use the `ListItemButton`,
 * `ListItemLink`, or `ListItemText` implementations instead.
 */
export class ListItem extends BaseListItem implements ListItemProperties {
  static override styles = [...BaseListItem.styles, styles];
  static override shadowRootOptions: ShadowRootInit = {
    ...BaseListItem.shadowRootOptions,
    delegatesFocus: true,
  };
  static readonly elementName: string = "mwc-list-item";

  override interaction: InteractionDirection = "inward";

  @property({ reflect: true })
  size: ListItemSize = "auto";

  @property({ reflect: true })
  shape: ListItemShape = "round";

  @property({ type: Boolean, reflect: true })
  selected = false;

  @property({ reflect: true })
  align: ListItemAlign | null = null;

  @property({ reflect: true, attribute: "align-start-adornment" })
  alignStartAdornment: ListItemAlignStartAdornment | null = null;

  @property({ reflect: true, attribute: "align-end-adornment" })
  alignEndAdornment: ListItemAlignEndAdornment | null = null;

  @property()
  rel?: string;

  @property()
  href: string = "";

  @property()
  hreflang?: string;

  @property()
  target?: string;

  @property()
  download?: string;

  @property()
  referrerPolicy?: string;

  @property()
  ping?: string;

  @property()
  type?: string;

  @state()
  _hasStartIcon = false;

  @state()
  _hasStartAvatar = false;

  @state()
  _hasStartImage = false;

  @property({ attribute: "has-start-video", reflect: true, type: Boolean })
  _hasStartVideo = false;

  @state()
  _hasEndIcon = false;

  @state()
  _hasEndAvatar = false;

  @state()
  _hasEndImage = false;

  @state()
  _hasEndVideo = false;

  @state()
  _hasEndText = false;

  constructor() {
    super();

    this.internals.role = "listitem";
  }

  override render(): TemplateResult {
    if (this.href) {
      return this.renderLink();
    }

    return this.renderButton();
  }

  #renderSlots(): TemplateResult {
    return html`
      ${this.#renderAdornmentSlot("start")}
      <div part="content" class="content">
        <slot name="overline" class="overline"></slot>
        <slot></slot>
        <slot name="supporting-text" class="supporting-text"></slot>
      </div>
      ${this.#renderAdornmentSlot("end")}
    `;
  }

  #renderAdornmentSlot(placement: "start" | "end"): TemplateResult {
    let hasIcon: boolean;
    let hasAvatar: boolean;
    let hasImage: boolean;
    let hasVideo: boolean;
    if (placement === "start") {
      hasIcon = this._hasStartIcon;
      hasAvatar = this._hasStartAvatar;
      hasImage = this._hasStartImage;
      hasVideo = this._hasStartVideo;
    } else {
      hasIcon = this._hasEndIcon;
      hasAvatar = this._hasEndAvatar;
      hasImage = this._hasEndImage;
      hasVideo = this._hasEndVideo;
    }

    const hidden =
      !hasIcon &&
      !hasAvatar &&
      !hasImage &&
      !hasVideo &&
      (placement === "start" || !this._hasEndText);

    return html`
      <slot name="${placement}" class="${placement}" ?hidden=${hidden}>
        <slot
          name="${placement}-icon"
          class="icon"
          ?hidden=${!hasIcon}
          @slotchange=${this.#handleSlotChange}
        ></slot>
        <slot
          name="${placement}-avatar"
          ?hidden=${!hasAvatar}
          @slotchange=${this.#handleSlotChange}
        ></slot>
        <slot
          name="${placement}-image"
          class="image"
          ?hidden=${!hasImage}
          @slotchange=${this.#handleSlotChange}
        ></slot>
        <slot
          name="${placement}-video"
          class="video"
          ?hidden=${!hasVideo}
          @slotchange=${this.#handleSlotChange}
        ></slot>
        ${this.#renderEndText(placement === "end")}
      </slot>
    `;
  }

  #renderEndText(rendered: boolean): TemplateResult | null {
    if (!rendered) {
      return null;
    }

    return html`<slot
      name="end-text"
      class="end-text"
      ?hidden=${!this._hasEndText}
      @slotchange=${this.#handleSlotChange}
    ></slot>`;
  }

  protected renderLink(): TemplateResult {
    const props: Partial<HTMLAnchorElement> = {};
    for (const name of PASS_THROUGH_LINK_PROPS) {
      props[name] = this[name];
    }

    return html`
      <a
        ${spread(props)}
        class="state-layer-target"
        @focus=${this._updateFocusVisible}
        @blur=${this._updateFocusVisible}
      >
        ${this.#renderSlots()}${this._renderStateLayer()}
      </a>
    `;
  }

  protected renderButton(
    role: "button" | "option" | "menuitem" = "button",
  ): TemplateResult {
    // only the button role starts with a tabIndex of 0
    let tabIndex = role === "button" ? 0 : -1;
    let ariaDisabled: "true" | undefined;
    let ariaSelected: "true" | "false" | undefined;
    if (this.disabled) {
      ariaDisabled = "true";
      tabIndex = -1;
    }

    if (this.selected !== undefined) {
      ariaSelected = this.selected ? "true" : "false";
    }

    return html`
      <div
        aria-disabled=${ifDefined(ariaDisabled)}
        aria-selected=${ifDefined(ariaSelected)}
        role="${role}"
        class="state-layer-target"
        tabindex=${tabIndex}
        @click=${this.handleButtonClick}
        @keydown=${this.handleButtonKeyDown}
        @focus=${this._updateFocusVisible}
        @blur=${this._updateFocusVisible}
      >
        ${this.#renderSlots()}${this._renderStateLayer()}
      </div>
    `;
  }

  protected handleButtonClick(event: MouseEvent): void {
    if (this.isDisabled()) {
      event.preventDefault();
    }
  }

  protected handleButtonKeyDown(event: KeyboardEvent): void {
    handleKeyboardClickEvent({
      event,
      target: this,
      disabled: this.isDisabled(),
    });
  }

  #handleSlotChange(event: Event): void {
    const slotName = (event.currentTarget as HTMLSlotElement).name ?? "";
    let name:
      | "_hasStartIcon"
      | "_hasStartAvatar"
      | "_hasStartImage"
      | "_hasStartVideo"
      | "_hasEndIcon"
      | "_hasEndAvatar"
      | "_hasEndImage"
      | "_hasEndVideo"
      | "_hasEndText";
    switch (slotName) {
      case "start-icon":
        name = "_hasStartIcon";
        break;
      case "start-avatar":
        name = "_hasStartAvatar";
        break;
      case "start-image":
        name = "_hasStartImage";
        break;
      case "start-video":
        name = "_hasStartVideo";
        break;
      case "end-icon":
        name = "_hasEndIcon";
        break;
      case "end-avatar":
        name = "_hasEndAvatar";
        break;
      case "end-image":
        name = "_hasEndImage";
        break;
      case "end-video":
        name = "_hasEndVideo";
        break;
      case "end-text":
        name = "_hasEndText";
        break;
      default:
        return;
    }

    const slotted = isSlotted(event);
    this[name] = slotted;
  }
}

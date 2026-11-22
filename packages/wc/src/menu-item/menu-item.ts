import { type TemplateResult } from "lit";
import { property } from "lit/decorators.js";

import { ListItem } from "../list-item/list-item.js";
import { CloseMenuEvent } from "../menu/events.js";
import type { CloseMenuReason } from "../menu/types.js";
import { handleKeyboardClickEvent } from "../utils/keyboard.js";
import type { MenuItemProperties } from "./types.js";

export class MenuItem extends ListItem implements MenuItemProperties {
  static override readonly elementName: string = "mwc-menu-item";

  @property({ type: Boolean, attribute: "keep-open" })
  keepOpen = false;

  @property({ type: Boolean, attribute: "menu-toggle" })
  menuToggle = false;

  constructor() {
    super();

    this.internals.role = "presentation";
  }

  protected override renderButton(
    role: "menuitem" | "option" = "menuitem",
  ): TemplateResult {
    return super.renderButton(role);
  }

  protected override handleButtonClick(event: MouseEvent): void {
    super.handleButtonClick(event);
    if (!event.defaultPrevented) {
      this.#closeMenu();
    }
  }

  protected override handleButtonKeyDown(event: KeyboardEvent): void {
    const disabled = this.isDisabled();
    const clicked = handleKeyboardClickEvent({
      event,
      target: this,
      disabled,
    });
    if (clicked && !disabled) {
      this.#closeMenu();
    }
  }

  #closeMenu(reason: CloseMenuReason = "click"): void {
    if (this.keepOpen || this.menuToggle) {
      return;
    }

    this.dispatchEvent(new CloseMenuEvent({ reason, initiator: this }));
  }
}

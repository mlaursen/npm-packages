import type {
  CloseMenuEventDetail,
  CloseMenuEventInit,
  CloseMenuReason,
} from "./types.js";

export class CloseMenuEvent extends Event implements CloseMenuEventDetail {
  static readonly type = "close-menu";
  readonly reason: CloseMenuReason;
  readonly initiator: HTMLElement;
  readonly closePath: HTMLElement[];

  constructor(detail: CloseMenuEventInit, eventInitDict?: EventInit) {
    super(CloseMenuEvent.type, {
      bubbles: true,
      composed: true,
      cancelable: true,
      ...eventInitDict,
    });
    this.reason = detail.reason;
    this.initiator = detail.initiator;
    this.closePath = [detail.initiator];
  }
}

declare global {
  interface GlobalEventHandlersEventMap {
    "close-menu": CloseMenuEvent;
  }
}

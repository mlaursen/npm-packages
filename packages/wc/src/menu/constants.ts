import { createAnimation } from "../animations/createAnimation.js";
import { fade } from "../animations/fade.js";
import { Duration, Easing } from "../transition/constants.js";
import type { AnimateMenuElementMap } from "./types.js";

export const DEFAULT_MENU_OPEN_ANIMATION = {
  menu: [
    fade({ from: 0, to: 1, duration: Duration.Short1 }),
    createAnimation({
      from: {
        height: "0px",
        overflow: "hidden",
      },
      to: {
        height: "var(--_height)",
        overflow: "hidden",
      },
      easing: Easing.Emphasized,
      duration: Duration.Long2,
    }),
  ],
  items: [],
} as const satisfies AnimateMenuElementMap;

export const DEFAULT_MENU_CLOSE_ANIMATION = {
  menu: [
    fade({
      from: 1,
      to: 0,
      duration: Duration.Short2,
      delay: Duration.Short2,
    }),
    createAnimation({
      from: [
        {
          height: "var(--_height)",
          overflow: "hidden",
        },
        {
          offset: 0.2,
          height: "var(--_height)",
          overflow: "hidden",
        },
      ],
      to: {
        height: "calc(var(--_height) * 0.35)",
        overflow: "hidden",
      },
      easing: Easing.Emphasized,
      duration: Duration.Short4,
    }),
  ],
  items: [],
} as const satisfies AnimateMenuElementMap;

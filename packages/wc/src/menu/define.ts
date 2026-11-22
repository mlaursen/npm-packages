import { safeDefine } from "../utils/safeDefine.js";
import { Menu } from "./menu.js";

safeDefine(Menu);

declare global {
  interface HTMLElementTagNameMap {
    "mwc-menu": Menu;
  }
}

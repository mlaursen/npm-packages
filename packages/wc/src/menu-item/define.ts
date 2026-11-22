import { safeDefine } from "../utils/safeDefine.js";
import { MenuItem } from "./menu-item.js";

safeDefine(MenuItem);

declare global {
  interface HTMLElementTagNameMap {
    "mwc-menu-item": MenuItem;
  }
}

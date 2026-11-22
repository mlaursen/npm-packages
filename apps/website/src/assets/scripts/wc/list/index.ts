import type {
  Avatar,
  Box,
  List,
  MaterialSymbol,
  ObjectFit,
} from "@mlaursen/wc";
import { Checkbox, isCustomElement, Radio } from "@mlaursen/wc";
import z from "zod";

import { listItem } from "../../../../packages/wc/wc.11tydata.js";

const form = document.querySelector("form");
const playgroundTarget = document.querySelector<Box>("#playground-target");
const list = playgroundTarget?.querySelector<List>("mwc-list");
const items = [...(playgroundTarget?.querySelectorAll("mwc-list-item") ?? [])];
const autoSize = document.querySelector<Radio>("mwc-radio[size][value=auto]");
const smallSize = document.querySelector<Radio>("mwc-radio[size][value=small]");
const smallSizeLabel = smallSize?.closest("mwc-typography");
const mediumSize = document.querySelector<Radio>(
  "mwc-radio[size][value=medium]",
);
const mediumSizeLabel = mediumSize?.closest("mwc-typography");

const startIcon = document.querySelector<MaterialSymbol>("#start-icon");
const startAvatar = document.querySelector<Avatar>("#start-avatar");
const startImage = document.querySelector<ObjectFit>("#start-image");
const startVideo = document.querySelector<ObjectFit>("#start-video");
const endIcon = document.querySelector<MaterialSymbol>("#end-icon");
const endAvatar = document.querySelector<Avatar>("#end-avatar");
const endImage = document.querySelector<ObjectFit>("#end-image");
const endVideo = document.querySelector<ObjectFit>("#end-video");
const endText = document.querySelector<HTMLDivElement>("#end-text");
const overline = document.querySelector<HTMLDivElement>("#overline");
const supportingText =
  document.querySelector<HTMLDivElement>("#supporting-text");

if (
  !form ||
  !playgroundTarget ||
  !list ||
  items.length === 0 ||
  !autoSize ||
  !smallSize ||
  !smallSizeLabel ||
  !mediumSize ||
  !mediumSizeLabel ||
  !startIcon ||
  !startAvatar ||
  !startImage ||
  !startVideo ||
  !endIcon ||
  !endAvatar ||
  !endImage ||
  !endVideo ||
  !endText ||
  !overline ||
  !supportingText
) {
  throw new Error("Missing stuffs");
}

const START_ADORNMENT_TEMPLATES: Record<string, Element> = {
  icon: startIcon,
  avatar: startAvatar,
  image: startImage,
  video: startVideo,
};

const END_ADORNMENT_TEMPLATES: Record<string, Element> = {
  icon: endIcon,
  avatar: endAvatar,
  image: endImage,
  video: endVideo,
  text: endText,
};

const updateAdornments = (value: string, start: boolean): void => {
  const template = (
    start ? START_ADORNMENT_TEMPLATES : END_ADORNMENT_TEMPLATES
  )[value];

  const prefix = start ? "start" : "end";

  if (value === "image" || value === "video") {
    smallSize.disabled = true;
    smallSizeLabel.color = "disabled";
    if (smallSize.checked) {
      autoSize.checked = true;
      smallSize.checked = false;
    }

    if (value === "video") {
      mediumSize.disabled = true;
      mediumSizeLabel.color = "disabled";
      if (mediumSize.checked) {
        autoSize.checked = true;
        mediumSize.checked = false;
      }
    }
  } else {
    smallSize.disabled = false;
    smallSizeLabel.removeAttribute("color");
    mediumSize.disabled = false;
    mediumSizeLabel.removeAttribute("color");
  }

  for (const item of items) {
    const existingSlots = [...item.querySelectorAll(`[slot^="${prefix}"]`)];
    for (const slot of existingSlots) {
      slot.remove();
    }

    if (!template) {
      continue;
    }

    const cloned = template.cloneNode(true) as Element;
    cloned.slot = `${prefix}-${value}`;
    item.append(cloned);
  }
};

const updateText = (
  variant: "label" | "overline" | "supporting-text",
): void => {
  const template = variant === "overline" ? overline : supportingText;
  for (const item of items) {
    const existingSlots = [
      ...item.querySelectorAll("[slot=supporting-text],[slot=overline]"),
    ];
    for (const slot of existingSlots) {
      slot.remove();
    }

    if (variant === "label") {
      continue;
    }

    const cloned = template.cloneNode(true) as Element;
    cloned.slot = variant;
    item.append(cloned);
  }
};

const schema = z
  .object({
    startAdornment: z.enum(listItem.startAdornments),
    endAdornment: z.enum(listItem.endAdornments),
    align: z.enum(listItem.aligns),
    alignStartAdornment: z.enum(listItem.startAdornmentAligns),
    alignEndAdornment: z.enum(listItem.endAdornmentAligns),
    shape: z.enum(listItem.shapes),
    size: z.enum(listItem.sizes),
    textVariant: z.enum(listItem.textVariants),
    selected: z.boolean(),
    disabled: z.boolean(),
    fullWidth: z.boolean(),
    maxWidth: z.boolean(),
  })
  .partial();

form.addEventListener("change", (event) => {
  const target = event.target;
  const isCheckbox = isCustomElement(target, Checkbox);
  if (!isCheckbox && !isCustomElement(target, Radio)) {
    return;
  }

  const { name, value, checked } = target;
  const parsed = schema.safeParse({ [name]: isCheckbox ? checked : value });
  if (!parsed.success) {
    return;
  }
  const {
    startAdornment,
    endAdornment,
    shape,
    size,
    textVariant,
    disabled,
    fullWidth,
    maxWidth,
    selected,
    align,
    alignEndAdornment,
    alignStartAdornment,
  } = parsed.data;

  const adornment = startAdornment ?? endAdornment;
  if (adornment) {
    updateAdornments(adornment, adornment === startAdornment);
    return;
  }

  if (textVariant) {
    updateText(textVariant);
    return;
  }

  const widthToggle = fullWidth ?? maxWidth;
  if (typeof widthToggle === "boolean") {
    const className = widthToggle === fullWidth ? "full-width" : "max-width";
    list.classList.toggle(className, fullWidth);
    return;
  }

  for (const item of items) {
    item.align = align ?? item.align;
    item.alignStartAdornment = alignStartAdornment ?? item.alignStartAdornment;
    item.alignEndAdornment = alignEndAdornment ?? item.alignEndAdornment;

    item.shape = shape ?? item.shape;
    item.size = size ?? item.size;

    item.disabled = disabled ?? item.disabled;
    item.selected = selected ?? item.selected;
  }
});

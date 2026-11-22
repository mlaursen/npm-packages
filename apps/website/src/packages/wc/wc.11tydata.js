// @ts-check
export const repoName = "npm-packages";
export const packagePath = "packages/wc";
export const packageName = "@mlaursen/wc";
export const title = `${packageName}: An accessible web component library`;
export const siteName = `${packageName} documentation`;
export const description =
  "Accessible web components built to the the foundation for web applications. The default styles are based on material design.";
export const symbols = true;

export const currentVersion = 0;

export const materialThemeBuilderUrl =
  "https://material-foundation.github.io/material-theme-builder/";

/** @type {import("@mlaursen/wc").DefaultComponentSize[]} */
export const defaultSizes = ["small", "medium", "large"];

/** @type {import("@mlaursen/wc").Margin[]} */
export const margins = ["none", "top", "bottom", "centered", "start", "end"];

/** @type {import("@mlaursen/wc").DefaultComponentExtraSize[]} */
export const defaultExtraSizes = [
  "extra-small",
  ...defaultSizes,
  "extra-large",
];

/** @type {import("@mlaursen/wc").DefaultPopoverPlacement[]} */
export const defaultPopoverPlacements = [
  "start",
  "start-center",
  "start-end",
  "span-bottom-left",
  "span-top-left",
  "center-start",
  "center",
  "center-end",
  "span-bottom-right",
  "span-top-right",
  "end-start",
  "end-center",
  "end",
];

/** @type {import("@mlaursen/wc").DefaultComponentShape[]} */
const defaultShapes = ["square", "round"];

/** @type {import("@mlaursen/wc").BasePaletteTheme[]} */
const baseThemes = ["primary", "secondary", "tertiary", "error"];
export const theme = {
  baseThemes,

  /** @type {import("@mlaursen/wc").PaletteBackgroundColor[]} */
  // @ts-expect-error does not like the flatMap
  backgrounds: [
    "background",
    "surface",
    "surface-variant",
    "surface-dim",
    "surface-bright",
    "surface-container-lowest",
    "surface-container-low",
    "surface-container",
    "surface-container-high",
    "surface-container-highest",
    ...baseThemes.flatMap((name) => [name, `${name}-container`]),
  ],

  /** @type {import("@mlaursen/wc").PaletteTextColor[]} */
  // @ts-expect-error does not like the flatMap
  colors: [
    ...baseThemes.flatMap((name) => [
      name,
      `on-${name}`,
      `on-${name}-container`,
    ]),
    "on-background",
    "on-surface",
    "on-surface-variant",
    "disabled",
    "currentcolor",
  ],
};

export const appBar = {
  /** @type {import("@mlaursen/wc").AppBarSize[]} */
  sizes: defaultSizes,

  /** @type {import("@mlaursen/wc").AppBarVariant[]} */
  variants: ["flexible"],

  /** @type {import("@mlaursen/wc").AppBarPosition[]} */
  positions: ["top", "bottom"],

  /** @type {import("@mlaursen/wc").AppBarScrollBehavior[]} */
  scrollBehavior: [
    "static",
    "sticky",
    "fixed",
    "sticky-upwards",
    "fixed-upwards",
  ],
};

export const avatar = {
  /** @type {import("@mlaursen/wc").AvatarSize[]} */
  sizes: ["small", "medium"],

  /** @type {import("@mlaursen/wc").AvatarShape[]} */
  shapes: defaultShapes,
};

export const box = {
  /** @type {import("@mlaursen/wc").BoxAlignItems[]} */
  align: ["start", "center", "end", "stretch"],

  /** @type {import("@mlaursen/wc").BoxJustifyContent[]} */
  justify: [
    "start",
    "center",
    "end",
    "stretch",
    "space-around",
    "space-between",
    "space-evenly",
  ],

  /** @type {import("@mlaursen/wc").BoxGap[]} */
  gap: ["all", "row", "column", "none"],

  /** @type {import("@mlaursen/wc").BoxPadding[]} */
  padding: ["all", "block", "inline", "none"],

  /** @type {import("@mlaursen/wc").BoxGrid[]} */
  grid: [false, true, "fit", "fill"],

  inline: [false, true],

  fullWidth: [false, true],

  stacked: [false, true],

  reversed: [false, true],

  nowrap: [false, true],
};

export const button = {
  /** @type {import("@mlaursen/wc").ButtonSize[]} */
  sizes: defaultExtraSizes,

  /** @type {import("@mlaursen/wc").ButtonShape[]} */
  shapes: ["round", "square"],

  /** @type {import("@mlaursen/wc").ButtonVariant[]} */
  variants: ["tonal", "text", "outlined", "filled", "elevated"],

  states: ["normal", "unselected", "selected"],
};

export const asyncButton = {
  /** @type {import("@mlaursen/wc").AsyncButtonVariant[]} */
  asyncVariants: [
    "circular-overlay",
    "circular-start",
    "circular-end",
    "linear-start",
    "linear-end",
  ],
  /** @type {import("@mlaursen/wc").AsyncButtonDisabledVariant[]} */
  asyncDisabledVariants: ["aria-disabled", "disabled", null],
};

export const iconButton = {
  /** @type {(import("@mlaursen/wc").IconButtonWidth | null)[]} **/
  widths: ["narrow", null, "wide"],
};

export const card = {
  /** @type {import("@mlaursen/wc").CardVariant[]} */
  variants: ["elevated", "filled", "outlined"],
};

export const dialog = {
  /** @type {(import("@mlaursen/wc").DialogType)[]} **/
  types: ["alert", "modal"],

  /** @type {(import("@mlaursen/wc").DialogWidth)[]} **/
  widths: defaultSizes,
};

export const icon = {
  /** @type {(import("@mlaursen/wc").IconSize)[]} **/
  sizes: defaultSizes,
};

/** @type {import("@mlaursen/wc").ListItemAlign[]} */
const listItemAligns = ["start", "center", "end"];
export const listItem = {
  /** @type {(import("@mlaursen/wc").ListItemSize)[]} **/
  sizes: ["auto", ...defaultSizes],

  /** @type {(import("@mlaursen/wc").ListItemShape)[]} **/
  shapes: defaultShapes,

  startAdornments: /** @type {const} */ ([
    "none",
    "icon",
    "avatar",
    "image",
    "video",
  ]),
  endAdornments: /** @type {const} */ ([
    "none",
    "icon",
    "avatar",
    "image",
    "video",
    "text",
  ]),
  textVariants: /** @type {const} */ (["label", "overline", "supporting-text"]),

  toggles: /** @type {const} */ ([
    "disabled",
    "selected",
    "fullWidth",
    "maxWidth",
  ]),

  aligns: listItemAligns,
  startAdornmentAligns: listItemAligns,
  endAdornmentAligns: listItemAligns,
};

export const checkbox = {
  /** @type {(import("@mlaursen/wc").CheckboxSize)[]} **/
  sizes: defaultSizes,

  states: ["unchecked", "checked", "indeterminate", "error", "disabled"],
};

export const radio = {
  /** @type {(import("@mlaursen/wc").RadioSize)[]} **/
  sizes: defaultSizes,
};

export const switchEl = {
  /** @type {(import("@mlaursen/wc").SwitchSize)[]} **/
  sizes: defaultSizes,

  /** @type {(import("@mlaursen/wc").SwitchIcons)[]} **/
  icons: ["never", "checked", "always"],

  states: ["unchecked", "checked", "error", "disabled"],
};

export const sheet = {
  /** @type {(import("@mlaursen/wc").SheetShape)[]} **/
  shapes: defaultShapes,

  /** @type {(import("@mlaursen/wc").SheetPosition)[]} **/
  positions: ["right", "left", "bottom", "top"],

  /** @type {(import("@mlaursen/wc").SheetVariant)[]} **/
  variants: ["modal", "detached"],

  /** @type {(import("@mlaursen/wc").DialogWidth)[]} **/
  widths: defaultSizes,
};

export const textField = {
  /** @type {import("@mlaursen/wc").TextFieldSize[]} */
  sizes: ["normal", "small"],

  /** @type {import("@mlaursen/wc").TextFieldVariant[]} */
  variants: ["filled", "outlined"],

  /** @type {import("@mlaursen/wc").SupportedInputType[]} */
  types: [
    "text",
    "number",
    "email",
    "search",
    "tel",
    "url",
    "password",
    "textarea",
  ],

  /** @type {import("@mlaursen/wc").TextFieldShape[]} */
  shapes: ["round", "square"],

  states: ["normal", "disabled", "readOnly", "error"],
};

export const toast = {
  /** @type {import("@mlaursen/wc").ToastShape[]} */
  shapes: ["round", "square"],
};

export const popover = {
  /** @type {import("@mlaursen/wc").PopoverType[]} */
  types: ["auto", "hint", "manual"],

  placements: defaultPopoverPlacements,

  /** @type {import("@mlaursen/wc").PopoverInitiator[]} */
  initiators: [
    "all",
    "focus",
    "hover",
    "click",
    "no-click",
    "no-focus",
    "no-hover",
  ],
};

export const progress = {
  /** @type {import("@mlaursen/wc").ProgressVariant[]} */
  variants: ["primary", "secondary", "tertiary", "error"],

  linear: {
    /** @type {import("@mlaursen/wc").LinearProgressSize[]} */
    sizes: defaultSizes,
    /** @type {import("@mlaursen/wc").LinearProgressShape[]} */
    shapes: defaultShapes,
  },

  circular: {
    /** @type {import("@mlaursen/wc").CircularProgressSize[]} */
    sizes: defaultExtraSizes,

    /** @type {import("@mlaursen/wc").CircularProgressIndicatorWidth[]} */
    indicatorWidths: defaultSizes,
  },
};

export const tooltip = {
  placements: defaultPopoverPlacements,
};

export const objectFit = {
  /** @type {import("@mlaursen/wc").ObjectFitVariant[]} */
  variants: ["contain", "cover", "fill", "none", "scale-down"],
};

export const typography = {
  /** @type {import("@mlaursen/wc").TypographySize[]} */
  sizes: defaultSizes.toReversed(),

  /** @type {import("@mlaursen/wc").TypographyVariant[]} */
  variants: ["display", "headline", "title", "label", "body"],
};

export const eleventyComputed = {
  // /** @type {import("#types").EleventyComputedCallback<"playground", import("#types").WebComponentsMeta>} */
  // playground: (data) => {
  //   // console.log("data:", data);
  //   const slug = /** @type {keyof import("#types").WebComponentsMeta} */ (
  //     data.page.fileSlug
  //   );
  //   if (slug in data && data[slug] && typeof data[slug] === "object" && "playground" in data[slug]) {
  //     return data[slug].playground ?? null
  //   }
  //
  //   return null
  // },

  /** @type {import("#types").EleventyComputedCallback<"title">} */
  title: (data) => {
    if (data.page.title) {
      return `${data.page.title} - ${packageName}`;
    }

    return data.title || null;
  },
};

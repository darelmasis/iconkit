import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KeyboardIconLight as KeyboardIconLightClassic, KeyboardIconRegular as KeyboardIconRegularClassic, KeyboardIconSolid as KeyboardIconSolidClassic, KeyboardIconThin as KeyboardIconThinClassic } from "../static/classic/k.js";
import { KeyboardIconDefault as KeyboardIconDefaultDuotone, KeyboardIconLight as KeyboardIconLightDuotone, KeyboardIconRegular as KeyboardIconRegularDuotone, KeyboardIconThin as KeyboardIconThinDuotone } from "../static/duotone/k.js";
import { KeyboardIconRegular as KeyboardIconRegularPixel } from "../static/pixel/k.js";
import { KeyboardIconLight as KeyboardIconLightSharp, KeyboardIconRegular as KeyboardIconRegularSharp, KeyboardIconSolid as KeyboardIconSolidSharp, KeyboardIconThin as KeyboardIconThinSharp } from "../static/sharp/k.js";
import { KeyboardIconLight as KeyboardIconLightSharpDuotone, KeyboardIconRegular as KeyboardIconRegularSharpDuotone, KeyboardIconSolid as KeyboardIconSolidSharpDuotone, KeyboardIconThin as KeyboardIconThinSharpDuotone } from "../static/sharp-duotone/k.js";
import { KeyboardIconDuoSemibold as KeyboardIconDuoSemiboldUtility, KeyboardIconFillSemibold as KeyboardIconFillSemiboldUtility, KeyboardIconSemibold as KeyboardIconSemiboldUtility } from "../static/utility/k.js";
import { KeyboardIconSemibold as KeyboardIconSemiboldWhiteboard } from "../static/whiteboard/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KeyboardIconLightClassic,
    "regular": KeyboardIconRegularClassic,
    "solid": KeyboardIconSolidClassic,
    "thin": KeyboardIconThinClassic,
  },
  "duotone": {
    "default": KeyboardIconDefaultDuotone,
    "light": KeyboardIconLightDuotone,
    "regular": KeyboardIconRegularDuotone,
    "thin": KeyboardIconThinDuotone,
  },
  "pixel": {
    "regular": KeyboardIconRegularPixel,
  },
  "sharp": {
    "light": KeyboardIconLightSharp,
    "regular": KeyboardIconRegularSharp,
    "solid": KeyboardIconSolidSharp,
    "thin": KeyboardIconThinSharp,
  },
  "sharp-duotone": {
    "light": KeyboardIconLightSharpDuotone,
    "regular": KeyboardIconRegularSharpDuotone,
    "solid": KeyboardIconSolidSharpDuotone,
    "thin": KeyboardIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": KeyboardIconDuoSemiboldUtility,
    "fill-semibold": KeyboardIconFillSemiboldUtility,
    "semibold": KeyboardIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": KeyboardIconSemiboldWhiteboard,
  },
};

export const KeyboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);

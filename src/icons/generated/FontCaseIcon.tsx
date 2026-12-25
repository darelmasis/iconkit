import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FontCaseIconLight as FontCaseIconLightClassic, FontCaseIconRegular as FontCaseIconRegularClassic, FontCaseIconSolid as FontCaseIconSolidClassic, FontCaseIconThin as FontCaseIconThinClassic } from "../static/classic/f.js";
import { FontCaseIconDefault as FontCaseIconDefaultDuotone, FontCaseIconLight as FontCaseIconLightDuotone, FontCaseIconRegular as FontCaseIconRegularDuotone, FontCaseIconThin as FontCaseIconThinDuotone } from "../static/duotone/f.js";
import { FontCaseIconDuoRegular as FontCaseIconDuoRegularJelly, FontCaseIconFillRegular as FontCaseIconFillRegularJelly, FontCaseIconRegular as FontCaseIconRegularJelly } from "../static/jelly/f.js";
import { FontCaseIconLight as FontCaseIconLightSharp, FontCaseIconRegular as FontCaseIconRegularSharp, FontCaseIconSolid as FontCaseIconSolidSharp, FontCaseIconThin as FontCaseIconThinSharp } from "../static/sharp/f.js";
import { FontCaseIconLight as FontCaseIconLightSharpDuotone, FontCaseIconRegular as FontCaseIconRegularSharpDuotone, FontCaseIconSolid as FontCaseIconSolidSharpDuotone, FontCaseIconThin as FontCaseIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FontCaseIconDuoSemibold as FontCaseIconDuoSemiboldUtility, FontCaseIconFillSemibold as FontCaseIconFillSemiboldUtility, FontCaseIconSemibold as FontCaseIconSemiboldUtility } from "../static/utility/f.js";
import { FontCaseIconSemibold as FontCaseIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FontCaseIconLightClassic,
    "regular": FontCaseIconRegularClassic,
    "solid": FontCaseIconSolidClassic,
    "thin": FontCaseIconThinClassic,
  },
  "duotone": {
    "default": FontCaseIconDefaultDuotone,
    "light": FontCaseIconLightDuotone,
    "regular": FontCaseIconRegularDuotone,
    "thin": FontCaseIconThinDuotone,
  },
  "jelly": {
    "duo-regular": FontCaseIconDuoRegularJelly,
    "fill-regular": FontCaseIconFillRegularJelly,
    "regular": FontCaseIconRegularJelly,
  },
  "sharp": {
    "light": FontCaseIconLightSharp,
    "regular": FontCaseIconRegularSharp,
    "solid": FontCaseIconSolidSharp,
    "thin": FontCaseIconThinSharp,
  },
  "sharp-duotone": {
    "light": FontCaseIconLightSharpDuotone,
    "regular": FontCaseIconRegularSharpDuotone,
    "solid": FontCaseIconSolidSharpDuotone,
    "thin": FontCaseIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": FontCaseIconDuoSemiboldUtility,
    "fill-semibold": FontCaseIconFillSemiboldUtility,
    "semibold": FontCaseIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": FontCaseIconSemiboldWhiteboard,
  },
};

export const FontCaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

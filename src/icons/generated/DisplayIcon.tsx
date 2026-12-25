import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DisplayIconLight as DisplayIconLightClassic, DisplayIconRegular as DisplayIconRegularClassic, DisplayIconSolid as DisplayIconSolidClassic, DisplayIconThin as DisplayIconThinClassic } from "../static/classic/d.js";
import { DisplayIconDefault as DisplayIconDefaultDuotone, DisplayIconLight as DisplayIconLightDuotone, DisplayIconRegular as DisplayIconRegularDuotone, DisplayIconThin as DisplayIconThinDuotone } from "../static/duotone/d.js";
import { DisplayIconLight as DisplayIconLightSharp, DisplayIconRegular as DisplayIconRegularSharp, DisplayIconSolid as DisplayIconSolidSharp, DisplayIconThin as DisplayIconThinSharp } from "../static/sharp/d.js";
import { DisplayIconLight as DisplayIconLightSharpDuotone, DisplayIconRegular as DisplayIconRegularSharpDuotone, DisplayIconSolid as DisplayIconSolidSharpDuotone, DisplayIconThin as DisplayIconThinSharpDuotone } from "../static/sharp-duotone/d.js";
import { DisplayIconDuoSemibold as DisplayIconDuoSemiboldUtility, DisplayIconFillSemibold as DisplayIconFillSemiboldUtility, DisplayIconSemibold as DisplayIconSemiboldUtility } from "../static/utility/d.js";
import { DisplayIconSemibold as DisplayIconSemiboldWhiteboard } from "../static/whiteboard/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DisplayIconLightClassic,
    "regular": DisplayIconRegularClassic,
    "solid": DisplayIconSolidClassic,
    "thin": DisplayIconThinClassic,
  },
  "duotone": {
    "default": DisplayIconDefaultDuotone,
    "light": DisplayIconLightDuotone,
    "regular": DisplayIconRegularDuotone,
    "thin": DisplayIconThinDuotone,
  },
  "sharp": {
    "light": DisplayIconLightSharp,
    "regular": DisplayIconRegularSharp,
    "solid": DisplayIconSolidSharp,
    "thin": DisplayIconThinSharp,
  },
  "sharp-duotone": {
    "light": DisplayIconLightSharpDuotone,
    "regular": DisplayIconRegularSharpDuotone,
    "solid": DisplayIconSolidSharpDuotone,
    "thin": DisplayIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": DisplayIconDuoSemiboldUtility,
    "fill-semibold": DisplayIconFillSemiboldUtility,
    "semibold": DisplayIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": DisplayIconSemiboldWhiteboard,
  },
};

export const DisplayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

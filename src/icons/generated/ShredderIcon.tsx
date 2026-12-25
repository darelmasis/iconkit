import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShredderIconLight as ShredderIconLightClassic, ShredderIconRegular as ShredderIconRegularClassic, ShredderIconSolid as ShredderIconSolidClassic, ShredderIconThin as ShredderIconThinClassic } from "../static/classic/s.js";
import { ShredderIconDefault as ShredderIconDefaultDuotone, ShredderIconLight as ShredderIconLightDuotone, ShredderIconRegular as ShredderIconRegularDuotone, ShredderIconThin as ShredderIconThinDuotone } from "../static/duotone/s.js";
import { ShredderIconLight as ShredderIconLightSharp, ShredderIconRegular as ShredderIconRegularSharp, ShredderIconSolid as ShredderIconSolidSharp, ShredderIconThin as ShredderIconThinSharp } from "../static/sharp/s.js";
import { ShredderIconLight as ShredderIconLightSharpDuotone, ShredderIconRegular as ShredderIconRegularSharpDuotone, ShredderIconSolid as ShredderIconSolidSharpDuotone, ShredderIconThin as ShredderIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { ShredderIconDuoSemibold as ShredderIconDuoSemiboldUtility, ShredderIconFillSemibold as ShredderIconFillSemiboldUtility, ShredderIconSemibold as ShredderIconSemiboldUtility } from "../static/utility/s.js";
import { ShredderIconSemibold as ShredderIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShredderIconLightClassic,
    "regular": ShredderIconRegularClassic,
    "solid": ShredderIconSolidClassic,
    "thin": ShredderIconThinClassic,
  },
  "duotone": {
    "default": ShredderIconDefaultDuotone,
    "light": ShredderIconLightDuotone,
    "regular": ShredderIconRegularDuotone,
    "thin": ShredderIconThinDuotone,
  },
  "sharp": {
    "light": ShredderIconLightSharp,
    "regular": ShredderIconRegularSharp,
    "solid": ShredderIconSolidSharp,
    "thin": ShredderIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShredderIconLightSharpDuotone,
    "regular": ShredderIconRegularSharpDuotone,
    "solid": ShredderIconSolidSharpDuotone,
    "thin": ShredderIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ShredderIconDuoSemiboldUtility,
    "fill-semibold": ShredderIconFillSemiboldUtility,
    "semibold": ShredderIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ShredderIconSemiboldWhiteboard,
  },
};

export const ShredderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

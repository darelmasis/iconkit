import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StarHalfAltIconLight as StarHalfAltIconLightClassic, StarHalfAltIconRegular as StarHalfAltIconRegularClassic, StarHalfAltIconSolid as StarHalfAltIconSolidClassic, StarHalfAltIconThin as StarHalfAltIconThinClassic } from "../static/classic/s.js";
import { StarHalfAltIconDefault as StarHalfAltIconDefaultDuotone, StarHalfAltIconLight as StarHalfAltIconLightDuotone, StarHalfAltIconRegular as StarHalfAltIconRegularDuotone, StarHalfAltIconThin as StarHalfAltIconThinDuotone } from "../static/duotone/s.js";
import { StarHalfAltIconLight as StarHalfAltIconLightSharp, StarHalfAltIconRegular as StarHalfAltIconRegularSharp, StarHalfAltIconSolid as StarHalfAltIconSolidSharp, StarHalfAltIconThin as StarHalfAltIconThinSharp } from "../static/sharp/s.js";
import { StarHalfAltIconLight as StarHalfAltIconLightSharpDuotone, StarHalfAltIconRegular as StarHalfAltIconRegularSharpDuotone, StarHalfAltIconSolid as StarHalfAltIconSolidSharpDuotone, StarHalfAltIconThin as StarHalfAltIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StarHalfAltIconLightClassic,
    "regular": StarHalfAltIconRegularClassic,
    "solid": StarHalfAltIconSolidClassic,
    "thin": StarHalfAltIconThinClassic,
  },
  "duotone": {
    "default": StarHalfAltIconDefaultDuotone,
    "light": StarHalfAltIconLightDuotone,
    "regular": StarHalfAltIconRegularDuotone,
    "thin": StarHalfAltIconThinDuotone,
  },
  "sharp": {
    "light": StarHalfAltIconLightSharp,
    "regular": StarHalfAltIconRegularSharp,
    "solid": StarHalfAltIconSolidSharp,
    "thin": StarHalfAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": StarHalfAltIconLightSharpDuotone,
    "regular": StarHalfAltIconRegularSharpDuotone,
    "solid": StarHalfAltIconSolidSharpDuotone,
    "thin": StarHalfAltIconThinSharpDuotone,
  },
};

export const StarHalfAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

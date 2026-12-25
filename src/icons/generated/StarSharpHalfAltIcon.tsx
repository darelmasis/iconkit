import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StarSharpHalfAltIconLight as StarSharpHalfAltIconLightClassic, StarSharpHalfAltIconRegular as StarSharpHalfAltIconRegularClassic, StarSharpHalfAltIconSolid as StarSharpHalfAltIconSolidClassic, StarSharpHalfAltIconThin as StarSharpHalfAltIconThinClassic } from "../static/classic/s.js";
import { StarSharpHalfAltIconDefault as StarSharpHalfAltIconDefaultDuotone, StarSharpHalfAltIconLight as StarSharpHalfAltIconLightDuotone, StarSharpHalfAltIconRegular as StarSharpHalfAltIconRegularDuotone, StarSharpHalfAltIconThin as StarSharpHalfAltIconThinDuotone } from "../static/duotone/s.js";
import { StarSharpHalfAltIconLight as StarSharpHalfAltIconLightSharp, StarSharpHalfAltIconRegular as StarSharpHalfAltIconRegularSharp, StarSharpHalfAltIconSolid as StarSharpHalfAltIconSolidSharp, StarSharpHalfAltIconThin as StarSharpHalfAltIconThinSharp } from "../static/sharp/s.js";
import { StarSharpHalfAltIconLight as StarSharpHalfAltIconLightSharpDuotone, StarSharpHalfAltIconRegular as StarSharpHalfAltIconRegularSharpDuotone, StarSharpHalfAltIconSolid as StarSharpHalfAltIconSolidSharpDuotone, StarSharpHalfAltIconThin as StarSharpHalfAltIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StarSharpHalfAltIconLightClassic,
    "regular": StarSharpHalfAltIconRegularClassic,
    "solid": StarSharpHalfAltIconSolidClassic,
    "thin": StarSharpHalfAltIconThinClassic,
  },
  "duotone": {
    "default": StarSharpHalfAltIconDefaultDuotone,
    "light": StarSharpHalfAltIconLightDuotone,
    "regular": StarSharpHalfAltIconRegularDuotone,
    "thin": StarSharpHalfAltIconThinDuotone,
  },
  "sharp": {
    "light": StarSharpHalfAltIconLightSharp,
    "regular": StarSharpHalfAltIconRegularSharp,
    "solid": StarSharpHalfAltIconSolidSharp,
    "thin": StarSharpHalfAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": StarSharpHalfAltIconLightSharpDuotone,
    "regular": StarSharpHalfAltIconRegularSharpDuotone,
    "solid": StarSharpHalfAltIconSolidSharpDuotone,
    "thin": StarSharpHalfAltIconThinSharpDuotone,
  },
};

export const StarSharpHalfAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

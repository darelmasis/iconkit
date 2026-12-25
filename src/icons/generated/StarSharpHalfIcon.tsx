import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StarSharpHalfIconLight as StarSharpHalfIconLightClassic, StarSharpHalfIconRegular as StarSharpHalfIconRegularClassic, StarSharpHalfIconSolid as StarSharpHalfIconSolidClassic, StarSharpHalfIconThin as StarSharpHalfIconThinClassic } from "../static/classic/s.js";
import { StarSharpHalfIconDefault as StarSharpHalfIconDefaultDuotone, StarSharpHalfIconLight as StarSharpHalfIconLightDuotone, StarSharpHalfIconRegular as StarSharpHalfIconRegularDuotone, StarSharpHalfIconThin as StarSharpHalfIconThinDuotone } from "../static/duotone/s.js";
import { StarSharpHalfIconLight as StarSharpHalfIconLightSharp, StarSharpHalfIconRegular as StarSharpHalfIconRegularSharp, StarSharpHalfIconSolid as StarSharpHalfIconSolidSharp, StarSharpHalfIconThin as StarSharpHalfIconThinSharp } from "../static/sharp/s.js";
import { StarSharpHalfIconLight as StarSharpHalfIconLightSharpDuotone, StarSharpHalfIconRegular as StarSharpHalfIconRegularSharpDuotone, StarSharpHalfIconSolid as StarSharpHalfIconSolidSharpDuotone, StarSharpHalfIconThin as StarSharpHalfIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StarSharpHalfIconLightClassic,
    "regular": StarSharpHalfIconRegularClassic,
    "solid": StarSharpHalfIconSolidClassic,
    "thin": StarSharpHalfIconThinClassic,
  },
  "duotone": {
    "default": StarSharpHalfIconDefaultDuotone,
    "light": StarSharpHalfIconLightDuotone,
    "regular": StarSharpHalfIconRegularDuotone,
    "thin": StarSharpHalfIconThinDuotone,
  },
  "sharp": {
    "light": StarSharpHalfIconLightSharp,
    "regular": StarSharpHalfIconRegularSharp,
    "solid": StarSharpHalfIconSolidSharp,
    "thin": StarSharpHalfIconThinSharp,
  },
  "sharp-duotone": {
    "light": StarSharpHalfIconLightSharpDuotone,
    "regular": StarSharpHalfIconRegularSharpDuotone,
    "solid": StarSharpHalfIconSolidSharpDuotone,
    "thin": StarSharpHalfIconThinSharpDuotone,
  },
};

export const StarSharpHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

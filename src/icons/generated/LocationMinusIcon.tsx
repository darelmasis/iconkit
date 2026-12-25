import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocationMinusIconLight as LocationMinusIconLightClassic, LocationMinusIconRegular as LocationMinusIconRegularClassic, LocationMinusIconSolid as LocationMinusIconSolidClassic, LocationMinusIconThin as LocationMinusIconThinClassic } from "../static/classic/l.js";
import { LocationMinusIconDefault as LocationMinusIconDefaultDuotone, LocationMinusIconLight as LocationMinusIconLightDuotone, LocationMinusIconRegular as LocationMinusIconRegularDuotone, LocationMinusIconThin as LocationMinusIconThinDuotone } from "../static/duotone/l.js";
import { LocationMinusIconLight as LocationMinusIconLightSharp, LocationMinusIconRegular as LocationMinusIconRegularSharp, LocationMinusIconSolid as LocationMinusIconSolidSharp, LocationMinusIconThin as LocationMinusIconThinSharp } from "../static/sharp/l.js";
import { LocationMinusIconLight as LocationMinusIconLightSharpDuotone, LocationMinusIconRegular as LocationMinusIconRegularSharpDuotone, LocationMinusIconSolid as LocationMinusIconSolidSharpDuotone, LocationMinusIconThin as LocationMinusIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LocationMinusIconLightClassic,
    "regular": LocationMinusIconRegularClassic,
    "solid": LocationMinusIconSolidClassic,
    "thin": LocationMinusIconThinClassic,
  },
  "duotone": {
    "default": LocationMinusIconDefaultDuotone,
    "light": LocationMinusIconLightDuotone,
    "regular": LocationMinusIconRegularDuotone,
    "thin": LocationMinusIconThinDuotone,
  },
  "sharp": {
    "light": LocationMinusIconLightSharp,
    "regular": LocationMinusIconRegularSharp,
    "solid": LocationMinusIconSolidSharp,
    "thin": LocationMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocationMinusIconLightSharpDuotone,
    "regular": LocationMinusIconRegularSharpDuotone,
    "solid": LocationMinusIconSolidSharpDuotone,
    "thin": LocationMinusIconThinSharpDuotone,
  },
};

export const LocationMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

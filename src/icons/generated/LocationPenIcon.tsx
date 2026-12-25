import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocationPenIconLight as LocationPenIconLightClassic, LocationPenIconRegular as LocationPenIconRegularClassic, LocationPenIconSolid as LocationPenIconSolidClassic, LocationPenIconThin as LocationPenIconThinClassic } from "../static/classic/l.js";
import { LocationPenIconDefault as LocationPenIconDefaultDuotone, LocationPenIconLight as LocationPenIconLightDuotone, LocationPenIconRegular as LocationPenIconRegularDuotone, LocationPenIconThin as LocationPenIconThinDuotone } from "../static/duotone/l.js";
import { LocationPenIconLight as LocationPenIconLightSharp, LocationPenIconRegular as LocationPenIconRegularSharp, LocationPenIconSolid as LocationPenIconSolidSharp, LocationPenIconThin as LocationPenIconThinSharp } from "../static/sharp/l.js";
import { LocationPenIconLight as LocationPenIconLightSharpDuotone, LocationPenIconRegular as LocationPenIconRegularSharpDuotone, LocationPenIconSolid as LocationPenIconSolidSharpDuotone, LocationPenIconThin as LocationPenIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LocationPenIconLightClassic,
    "regular": LocationPenIconRegularClassic,
    "solid": LocationPenIconSolidClassic,
    "thin": LocationPenIconThinClassic,
  },
  "duotone": {
    "default": LocationPenIconDefaultDuotone,
    "light": LocationPenIconLightDuotone,
    "regular": LocationPenIconRegularDuotone,
    "thin": LocationPenIconThinDuotone,
  },
  "sharp": {
    "light": LocationPenIconLightSharp,
    "regular": LocationPenIconRegularSharp,
    "solid": LocationPenIconSolidSharp,
    "thin": LocationPenIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocationPenIconLightSharpDuotone,
    "regular": LocationPenIconRegularSharpDuotone,
    "solid": LocationPenIconSolidSharpDuotone,
    "thin": LocationPenIconThinSharpDuotone,
  },
};

export const LocationPenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

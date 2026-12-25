import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocationPinIconLight as LocationPinIconLightClassic, LocationPinIconRegular as LocationPinIconRegularClassic, LocationPinIconSolid as LocationPinIconSolidClassic, LocationPinIconThin as LocationPinIconThinClassic } from "../static/classic/l.js";
import { LocationPinIconLight as LocationPinIconLightDuotone, LocationPinIconRegular as LocationPinIconRegularDuotone, LocationPinIconThin as LocationPinIconThinDuotone } from "../static/duotone/l.js";
import { LocationPinIconLight as LocationPinIconLightSharp, LocationPinIconRegular as LocationPinIconRegularSharp, LocationPinIconSolid as LocationPinIconSolidSharp, LocationPinIconThin as LocationPinIconThinSharp } from "../static/sharp/l.js";
import { LocationPinIconLight as LocationPinIconLightSharpDuotone, LocationPinIconRegular as LocationPinIconRegularSharpDuotone, LocationPinIconThin as LocationPinIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LocationPinIconLightClassic,
    "regular": LocationPinIconRegularClassic,
    "solid": LocationPinIconSolidClassic,
    "thin": LocationPinIconThinClassic,
  },
  "duotone": {
    "light": LocationPinIconLightDuotone,
    "regular": LocationPinIconRegularDuotone,
    "thin": LocationPinIconThinDuotone,
  },
  "sharp": {
    "light": LocationPinIconLightSharp,
    "regular": LocationPinIconRegularSharp,
    "solid": LocationPinIconSolidSharp,
    "thin": LocationPinIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocationPinIconLightSharpDuotone,
    "regular": LocationPinIconRegularSharpDuotone,
    "thin": LocationPinIconThinSharpDuotone,
  },
};

export const LocationPinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

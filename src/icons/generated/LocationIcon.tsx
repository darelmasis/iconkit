import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocationIconLight as LocationIconLightClassic, LocationIconRegular as LocationIconRegularClassic, LocationIconSolid as LocationIconSolidClassic, LocationIconThin as LocationIconThinClassic } from "../static/classic/l.js";
import { LocationIconDefault as LocationIconDefaultDuotone, LocationIconLight as LocationIconLightDuotone, LocationIconRegular as LocationIconRegularDuotone, LocationIconThin as LocationIconThinDuotone } from "../static/duotone/l.js";
import { LocationIconLight as LocationIconLightSharp, LocationIconRegular as LocationIconRegularSharp, LocationIconSolid as LocationIconSolidSharp, LocationIconThin as LocationIconThinSharp } from "../static/sharp/l.js";
import { LocationIconLight as LocationIconLightSharpDuotone, LocationIconRegular as LocationIconRegularSharpDuotone, LocationIconSolid as LocationIconSolidSharpDuotone, LocationIconThin as LocationIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LocationIconLightClassic,
    "regular": LocationIconRegularClassic,
    "solid": LocationIconSolidClassic,
    "thin": LocationIconThinClassic,
  },
  "duotone": {
    "default": LocationIconDefaultDuotone,
    "light": LocationIconLightDuotone,
    "regular": LocationIconRegularDuotone,
    "thin": LocationIconThinDuotone,
  },
  "sharp": {
    "light": LocationIconLightSharp,
    "regular": LocationIconRegularSharp,
    "solid": LocationIconSolidSharp,
    "thin": LocationIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocationIconLightSharpDuotone,
    "regular": LocationIconRegularSharpDuotone,
    "solid": LocationIconSolidSharpDuotone,
    "thin": LocationIconThinSharpDuotone,
  },
};

export const LocationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocationPinSlashIconLight as LocationPinSlashIconLightClassic, LocationPinSlashIconRegular as LocationPinSlashIconRegularClassic, LocationPinSlashIconSolid as LocationPinSlashIconSolidClassic, LocationPinSlashIconThin as LocationPinSlashIconThinClassic } from "../static/classic/l.js";
import { LocationPinSlashIconDefault as LocationPinSlashIconDefaultDuotone, LocationPinSlashIconLight as LocationPinSlashIconLightDuotone, LocationPinSlashIconRegular as LocationPinSlashIconRegularDuotone, LocationPinSlashIconThin as LocationPinSlashIconThinDuotone } from "../static/duotone/l.js";
import { LocationPinSlashIconLight as LocationPinSlashIconLightSharp, LocationPinSlashIconRegular as LocationPinSlashIconRegularSharp, LocationPinSlashIconSolid as LocationPinSlashIconSolidSharp, LocationPinSlashIconThin as LocationPinSlashIconThinSharp } from "../static/sharp/l.js";
import { LocationPinSlashIconLight as LocationPinSlashIconLightSharpDuotone, LocationPinSlashIconRegular as LocationPinSlashIconRegularSharpDuotone, LocationPinSlashIconSolid as LocationPinSlashIconSolidSharpDuotone, LocationPinSlashIconThin as LocationPinSlashIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LocationPinSlashIconLightClassic,
    "regular": LocationPinSlashIconRegularClassic,
    "solid": LocationPinSlashIconSolidClassic,
    "thin": LocationPinSlashIconThinClassic,
  },
  "duotone": {
    "default": LocationPinSlashIconDefaultDuotone,
    "light": LocationPinSlashIconLightDuotone,
    "regular": LocationPinSlashIconRegularDuotone,
    "thin": LocationPinSlashIconThinDuotone,
  },
  "sharp": {
    "light": LocationPinSlashIconLightSharp,
    "regular": LocationPinSlashIconRegularSharp,
    "solid": LocationPinSlashIconSolidSharp,
    "thin": LocationPinSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocationPinSlashIconLightSharpDuotone,
    "regular": LocationPinSlashIconRegularSharpDuotone,
    "solid": LocationPinSlashIconSolidSharpDuotone,
    "thin": LocationPinSlashIconThinSharpDuotone,
  },
};

export const LocationPinSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

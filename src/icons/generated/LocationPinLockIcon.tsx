import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocationPinLockIconLight as LocationPinLockIconLightClassic, LocationPinLockIconRegular as LocationPinLockIconRegularClassic, LocationPinLockIconSolid as LocationPinLockIconSolidClassic, LocationPinLockIconThin as LocationPinLockIconThinClassic } from "../static/classic/l.js";
import { LocationPinLockIconDefault as LocationPinLockIconDefaultDuotone, LocationPinLockIconLight as LocationPinLockIconLightDuotone, LocationPinLockIconRegular as LocationPinLockIconRegularDuotone, LocationPinLockIconThin as LocationPinLockIconThinDuotone } from "../static/duotone/l.js";
import { LocationPinLockIconLight as LocationPinLockIconLightSharp, LocationPinLockIconRegular as LocationPinLockIconRegularSharp, LocationPinLockIconSolid as LocationPinLockIconSolidSharp, LocationPinLockIconThin as LocationPinLockIconThinSharp } from "../static/sharp/l.js";
import { LocationPinLockIconLight as LocationPinLockIconLightSharpDuotone, LocationPinLockIconRegular as LocationPinLockIconRegularSharpDuotone, LocationPinLockIconSolid as LocationPinLockIconSolidSharpDuotone, LocationPinLockIconThin as LocationPinLockIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LocationPinLockIconLightClassic,
    "regular": LocationPinLockIconRegularClassic,
    "solid": LocationPinLockIconSolidClassic,
    "thin": LocationPinLockIconThinClassic,
  },
  "duotone": {
    "default": LocationPinLockIconDefaultDuotone,
    "light": LocationPinLockIconLightDuotone,
    "regular": LocationPinLockIconRegularDuotone,
    "thin": LocationPinLockIconThinDuotone,
  },
  "sharp": {
    "light": LocationPinLockIconLightSharp,
    "regular": LocationPinLockIconRegularSharp,
    "solid": LocationPinLockIconSolidSharp,
    "thin": LocationPinLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocationPinLockIconLightSharpDuotone,
    "regular": LocationPinLockIconRegularSharpDuotone,
    "solid": LocationPinLockIconSolidSharpDuotone,
    "thin": LocationPinLockIconThinSharpDuotone,
  },
};

export const LocationPinLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

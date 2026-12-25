import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocationPlusIconLight as LocationPlusIconLightClassic, LocationPlusIconRegular as LocationPlusIconRegularClassic, LocationPlusIconSolid as LocationPlusIconSolidClassic, LocationPlusIconThin as LocationPlusIconThinClassic } from "../static/classic/l.js";
import { LocationPlusIconDefault as LocationPlusIconDefaultDuotone, LocationPlusIconLight as LocationPlusIconLightDuotone, LocationPlusIconRegular as LocationPlusIconRegularDuotone, LocationPlusIconThin as LocationPlusIconThinDuotone } from "../static/duotone/l.js";
import { LocationPlusIconLight as LocationPlusIconLightSharp, LocationPlusIconRegular as LocationPlusIconRegularSharp, LocationPlusIconSolid as LocationPlusIconSolidSharp, LocationPlusIconThin as LocationPlusIconThinSharp } from "../static/sharp/l.js";
import { LocationPlusIconLight as LocationPlusIconLightSharpDuotone, LocationPlusIconRegular as LocationPlusIconRegularSharpDuotone, LocationPlusIconSolid as LocationPlusIconSolidSharpDuotone, LocationPlusIconThin as LocationPlusIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LocationPlusIconLightClassic,
    "regular": LocationPlusIconRegularClassic,
    "solid": LocationPlusIconSolidClassic,
    "thin": LocationPlusIconThinClassic,
  },
  "duotone": {
    "default": LocationPlusIconDefaultDuotone,
    "light": LocationPlusIconLightDuotone,
    "regular": LocationPlusIconRegularDuotone,
    "thin": LocationPlusIconThinDuotone,
  },
  "sharp": {
    "light": LocationPlusIconLightSharp,
    "regular": LocationPlusIconRegularSharp,
    "solid": LocationPlusIconSolidSharp,
    "thin": LocationPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocationPlusIconLightSharpDuotone,
    "regular": LocationPlusIconRegularSharpDuotone,
    "solid": LocationPlusIconSolidSharpDuotone,
    "thin": LocationPlusIconThinSharpDuotone,
  },
};

export const LocationPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

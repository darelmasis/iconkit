import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocationSmileIconLight as LocationSmileIconLightClassic, LocationSmileIconRegular as LocationSmileIconRegularClassic, LocationSmileIconSolid as LocationSmileIconSolidClassic, LocationSmileIconThin as LocationSmileIconThinClassic } from "../static/classic/l.js";
import { LocationSmileIconDefault as LocationSmileIconDefaultDuotone, LocationSmileIconLight as LocationSmileIconLightDuotone, LocationSmileIconRegular as LocationSmileIconRegularDuotone, LocationSmileIconThin as LocationSmileIconThinDuotone } from "../static/duotone/l.js";
import { LocationSmileIconLight as LocationSmileIconLightSharp, LocationSmileIconRegular as LocationSmileIconRegularSharp, LocationSmileIconSolid as LocationSmileIconSolidSharp, LocationSmileIconThin as LocationSmileIconThinSharp } from "../static/sharp/l.js";
import { LocationSmileIconLight as LocationSmileIconLightSharpDuotone, LocationSmileIconRegular as LocationSmileIconRegularSharpDuotone, LocationSmileIconSolid as LocationSmileIconSolidSharpDuotone, LocationSmileIconThin as LocationSmileIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LocationSmileIconLightClassic,
    "regular": LocationSmileIconRegularClassic,
    "solid": LocationSmileIconSolidClassic,
    "thin": LocationSmileIconThinClassic,
  },
  "duotone": {
    "default": LocationSmileIconDefaultDuotone,
    "light": LocationSmileIconLightDuotone,
    "regular": LocationSmileIconRegularDuotone,
    "thin": LocationSmileIconThinDuotone,
  },
  "sharp": {
    "light": LocationSmileIconLightSharp,
    "regular": LocationSmileIconRegularSharp,
    "solid": LocationSmileIconSolidSharp,
    "thin": LocationSmileIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocationSmileIconLightSharpDuotone,
    "regular": LocationSmileIconRegularSharpDuotone,
    "solid": LocationSmileIconSolidSharpDuotone,
    "thin": LocationSmileIconThinSharpDuotone,
  },
};

export const LocationSmileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

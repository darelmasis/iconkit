import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocationCheckIconLight as LocationCheckIconLightClassic, LocationCheckIconRegular as LocationCheckIconRegularClassic, LocationCheckIconSolid as LocationCheckIconSolidClassic, LocationCheckIconThin as LocationCheckIconThinClassic } from "../static/classic/l.js";
import { LocationCheckIconDefault as LocationCheckIconDefaultDuotone, LocationCheckIconLight as LocationCheckIconLightDuotone, LocationCheckIconRegular as LocationCheckIconRegularDuotone, LocationCheckIconThin as LocationCheckIconThinDuotone } from "../static/duotone/l.js";
import { LocationCheckIconLight as LocationCheckIconLightSharp, LocationCheckIconRegular as LocationCheckIconRegularSharp, LocationCheckIconSolid as LocationCheckIconSolidSharp, LocationCheckIconThin as LocationCheckIconThinSharp } from "../static/sharp/l.js";
import { LocationCheckIconLight as LocationCheckIconLightSharpDuotone, LocationCheckIconRegular as LocationCheckIconRegularSharpDuotone, LocationCheckIconSolid as LocationCheckIconSolidSharpDuotone, LocationCheckIconThin as LocationCheckIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LocationCheckIconLightClassic,
    "regular": LocationCheckIconRegularClassic,
    "solid": LocationCheckIconSolidClassic,
    "thin": LocationCheckIconThinClassic,
  },
  "duotone": {
    "default": LocationCheckIconDefaultDuotone,
    "light": LocationCheckIconLightDuotone,
    "regular": LocationCheckIconRegularDuotone,
    "thin": LocationCheckIconThinDuotone,
  },
  "sharp": {
    "light": LocationCheckIconLightSharp,
    "regular": LocationCheckIconRegularSharp,
    "solid": LocationCheckIconSolidSharp,
    "thin": LocationCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocationCheckIconLightSharpDuotone,
    "regular": LocationCheckIconRegularSharpDuotone,
    "solid": LocationCheckIconSolidSharpDuotone,
    "thin": LocationCheckIconThinSharpDuotone,
  },
};

export const LocationCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

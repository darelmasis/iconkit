import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocationXmarkIconLight as LocationXmarkIconLightClassic, LocationXmarkIconRegular as LocationXmarkIconRegularClassic, LocationXmarkIconSolid as LocationXmarkIconSolidClassic, LocationXmarkIconThin as LocationXmarkIconThinClassic } from "../static/classic/l.js";
import { LocationXmarkIconDefault as LocationXmarkIconDefaultDuotone, LocationXmarkIconLight as LocationXmarkIconLightDuotone, LocationXmarkIconRegular as LocationXmarkIconRegularDuotone, LocationXmarkIconThin as LocationXmarkIconThinDuotone } from "../static/duotone/l.js";
import { LocationXmarkIconLight as LocationXmarkIconLightSharp, LocationXmarkIconRegular as LocationXmarkIconRegularSharp, LocationXmarkIconSolid as LocationXmarkIconSolidSharp, LocationXmarkIconThin as LocationXmarkIconThinSharp } from "../static/sharp/l.js";
import { LocationXmarkIconLight as LocationXmarkIconLightSharpDuotone, LocationXmarkIconRegular as LocationXmarkIconRegularSharpDuotone, LocationXmarkIconSolid as LocationXmarkIconSolidSharpDuotone, LocationXmarkIconThin as LocationXmarkIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LocationXmarkIconLightClassic,
    "regular": LocationXmarkIconRegularClassic,
    "solid": LocationXmarkIconSolidClassic,
    "thin": LocationXmarkIconThinClassic,
  },
  "duotone": {
    "default": LocationXmarkIconDefaultDuotone,
    "light": LocationXmarkIconLightDuotone,
    "regular": LocationXmarkIconRegularDuotone,
    "thin": LocationXmarkIconThinDuotone,
  },
  "sharp": {
    "light": LocationXmarkIconLightSharp,
    "regular": LocationXmarkIconRegularSharp,
    "solid": LocationXmarkIconSolidSharp,
    "thin": LocationXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocationXmarkIconLightSharpDuotone,
    "regular": LocationXmarkIconRegularSharpDuotone,
    "solid": LocationXmarkIconSolidSharpDuotone,
    "thin": LocationXmarkIconThinSharpDuotone,
  },
};

export const LocationXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

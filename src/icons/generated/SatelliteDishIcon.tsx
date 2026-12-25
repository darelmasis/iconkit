import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SatelliteDishIconLight as SatelliteDishIconLightClassic, SatelliteDishIconRegular as SatelliteDishIconRegularClassic, SatelliteDishIconSolid as SatelliteDishIconSolidClassic, SatelliteDishIconThin as SatelliteDishIconThinClassic } from "../static/classic/s.js";
import { SatelliteDishIconDefault as SatelliteDishIconDefaultDuotone, SatelliteDishIconLight as SatelliteDishIconLightDuotone, SatelliteDishIconRegular as SatelliteDishIconRegularDuotone, SatelliteDishIconThin as SatelliteDishIconThinDuotone } from "../static/duotone/s.js";
import { SatelliteDishIconLight as SatelliteDishIconLightSharp, SatelliteDishIconRegular as SatelliteDishIconRegularSharp, SatelliteDishIconSolid as SatelliteDishIconSolidSharp, SatelliteDishIconThin as SatelliteDishIconThinSharp } from "../static/sharp/s.js";
import { SatelliteDishIconLight as SatelliteDishIconLightSharpDuotone, SatelliteDishIconRegular as SatelliteDishIconRegularSharpDuotone, SatelliteDishIconSolid as SatelliteDishIconSolidSharpDuotone, SatelliteDishIconThin as SatelliteDishIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SatelliteDishIconLightClassic,
    "regular": SatelliteDishIconRegularClassic,
    "solid": SatelliteDishIconSolidClassic,
    "thin": SatelliteDishIconThinClassic,
  },
  "duotone": {
    "default": SatelliteDishIconDefaultDuotone,
    "light": SatelliteDishIconLightDuotone,
    "regular": SatelliteDishIconRegularDuotone,
    "thin": SatelliteDishIconThinDuotone,
  },
  "sharp": {
    "light": SatelliteDishIconLightSharp,
    "regular": SatelliteDishIconRegularSharp,
    "solid": SatelliteDishIconSolidSharp,
    "thin": SatelliteDishIconThinSharp,
  },
  "sharp-duotone": {
    "light": SatelliteDishIconLightSharpDuotone,
    "regular": SatelliteDishIconRegularSharpDuotone,
    "solid": SatelliteDishIconSolidSharpDuotone,
    "thin": SatelliteDishIconThinSharpDuotone,
  },
};

export const SatelliteDishIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

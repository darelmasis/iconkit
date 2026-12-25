import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChargingStationIconLight as ChargingStationIconLightClassic, ChargingStationIconRegular as ChargingStationIconRegularClassic, ChargingStationIconSolid as ChargingStationIconSolidClassic, ChargingStationIconThin as ChargingStationIconThinClassic } from "../static/classic/c.js";
import { ChargingStationIconDefault as ChargingStationIconDefaultDuotone, ChargingStationIconLight as ChargingStationIconLightDuotone, ChargingStationIconRegular as ChargingStationIconRegularDuotone, ChargingStationIconThin as ChargingStationIconThinDuotone } from "../static/duotone/c.js";
import { ChargingStationIconLight as ChargingStationIconLightSharp, ChargingStationIconRegular as ChargingStationIconRegularSharp, ChargingStationIconSolid as ChargingStationIconSolidSharp, ChargingStationIconThin as ChargingStationIconThinSharp } from "../static/sharp/c.js";
import { ChargingStationIconLight as ChargingStationIconLightSharpDuotone, ChargingStationIconRegular as ChargingStationIconRegularSharpDuotone, ChargingStationIconSolid as ChargingStationIconSolidSharpDuotone, ChargingStationIconThin as ChargingStationIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChargingStationIconLightClassic,
    "regular": ChargingStationIconRegularClassic,
    "solid": ChargingStationIconSolidClassic,
    "thin": ChargingStationIconThinClassic,
  },
  "duotone": {
    "default": ChargingStationIconDefaultDuotone,
    "light": ChargingStationIconLightDuotone,
    "regular": ChargingStationIconRegularDuotone,
    "thin": ChargingStationIconThinDuotone,
  },
  "sharp": {
    "light": ChargingStationIconLightSharp,
    "regular": ChargingStationIconRegularSharp,
    "solid": ChargingStationIconSolidSharp,
    "thin": ChargingStationIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChargingStationIconLightSharpDuotone,
    "regular": ChargingStationIconRegularSharpDuotone,
    "solid": ChargingStationIconSolidSharpDuotone,
    "thin": ChargingStationIconThinSharpDuotone,
  },
};

export const ChargingStationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

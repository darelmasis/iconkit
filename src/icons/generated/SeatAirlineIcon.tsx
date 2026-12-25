import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SeatAirlineIconLight as SeatAirlineIconLightClassic, SeatAirlineIconRegular as SeatAirlineIconRegularClassic, SeatAirlineIconSolid as SeatAirlineIconSolidClassic, SeatAirlineIconThin as SeatAirlineIconThinClassic } from "../static/classic/s.js";
import { SeatAirlineIconDefault as SeatAirlineIconDefaultDuotone, SeatAirlineIconLight as SeatAirlineIconLightDuotone, SeatAirlineIconRegular as SeatAirlineIconRegularDuotone, SeatAirlineIconThin as SeatAirlineIconThinDuotone } from "../static/duotone/s.js";
import { SeatAirlineIconLight as SeatAirlineIconLightSharp, SeatAirlineIconRegular as SeatAirlineIconRegularSharp, SeatAirlineIconSolid as SeatAirlineIconSolidSharp, SeatAirlineIconThin as SeatAirlineIconThinSharp } from "../static/sharp/s.js";
import { SeatAirlineIconLight as SeatAirlineIconLightSharpDuotone, SeatAirlineIconRegular as SeatAirlineIconRegularSharpDuotone, SeatAirlineIconSolid as SeatAirlineIconSolidSharpDuotone, SeatAirlineIconThin as SeatAirlineIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SeatAirlineIconLightClassic,
    "regular": SeatAirlineIconRegularClassic,
    "solid": SeatAirlineIconSolidClassic,
    "thin": SeatAirlineIconThinClassic,
  },
  "duotone": {
    "default": SeatAirlineIconDefaultDuotone,
    "light": SeatAirlineIconLightDuotone,
    "regular": SeatAirlineIconRegularDuotone,
    "thin": SeatAirlineIconThinDuotone,
  },
  "sharp": {
    "light": SeatAirlineIconLightSharp,
    "regular": SeatAirlineIconRegularSharp,
    "solid": SeatAirlineIconSolidSharp,
    "thin": SeatAirlineIconThinSharp,
  },
  "sharp-duotone": {
    "light": SeatAirlineIconLightSharpDuotone,
    "regular": SeatAirlineIconRegularSharpDuotone,
    "solid": SeatAirlineIconSolidSharpDuotone,
    "thin": SeatAirlineIconThinSharpDuotone,
  },
};

export const SeatAirlineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

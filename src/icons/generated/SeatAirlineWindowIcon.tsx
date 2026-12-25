import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SeatAirlineWindowIconLight as SeatAirlineWindowIconLightClassic, SeatAirlineWindowIconRegular as SeatAirlineWindowIconRegularClassic, SeatAirlineWindowIconSolid as SeatAirlineWindowIconSolidClassic, SeatAirlineWindowIconThin as SeatAirlineWindowIconThinClassic } from "../static/classic/s.js";
import { SeatAirlineWindowIconDefault as SeatAirlineWindowIconDefaultDuotone, SeatAirlineWindowIconLight as SeatAirlineWindowIconLightDuotone, SeatAirlineWindowIconRegular as SeatAirlineWindowIconRegularDuotone, SeatAirlineWindowIconThin as SeatAirlineWindowIconThinDuotone } from "../static/duotone/s.js";
import { SeatAirlineWindowIconLight as SeatAirlineWindowIconLightSharp, SeatAirlineWindowIconRegular as SeatAirlineWindowIconRegularSharp, SeatAirlineWindowIconSolid as SeatAirlineWindowIconSolidSharp, SeatAirlineWindowIconThin as SeatAirlineWindowIconThinSharp } from "../static/sharp/s.js";
import { SeatAirlineWindowIconLight as SeatAirlineWindowIconLightSharpDuotone, SeatAirlineWindowIconRegular as SeatAirlineWindowIconRegularSharpDuotone, SeatAirlineWindowIconSolid as SeatAirlineWindowIconSolidSharpDuotone, SeatAirlineWindowIconThin as SeatAirlineWindowIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SeatAirlineWindowIconLightClassic,
    "regular": SeatAirlineWindowIconRegularClassic,
    "solid": SeatAirlineWindowIconSolidClassic,
    "thin": SeatAirlineWindowIconThinClassic,
  },
  "duotone": {
    "default": SeatAirlineWindowIconDefaultDuotone,
    "light": SeatAirlineWindowIconLightDuotone,
    "regular": SeatAirlineWindowIconRegularDuotone,
    "thin": SeatAirlineWindowIconThinDuotone,
  },
  "sharp": {
    "light": SeatAirlineWindowIconLightSharp,
    "regular": SeatAirlineWindowIconRegularSharp,
    "solid": SeatAirlineWindowIconSolidSharp,
    "thin": SeatAirlineWindowIconThinSharp,
  },
  "sharp-duotone": {
    "light": SeatAirlineWindowIconLightSharpDuotone,
    "regular": SeatAirlineWindowIconRegularSharpDuotone,
    "solid": SeatAirlineWindowIconSolidSharpDuotone,
    "thin": SeatAirlineWindowIconThinSharpDuotone,
  },
};

export const SeatAirlineWindowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

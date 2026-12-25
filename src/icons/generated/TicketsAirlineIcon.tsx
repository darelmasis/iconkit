import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TicketsAirlineIconLight as TicketsAirlineIconLightClassic, TicketsAirlineIconRegular as TicketsAirlineIconRegularClassic, TicketsAirlineIconSolid as TicketsAirlineIconSolidClassic, TicketsAirlineIconThin as TicketsAirlineIconThinClassic } from "../static/classic/t.js";
import { TicketsAirlineIconDefault as TicketsAirlineIconDefaultDuotone, TicketsAirlineIconLight as TicketsAirlineIconLightDuotone, TicketsAirlineIconRegular as TicketsAirlineIconRegularDuotone, TicketsAirlineIconThin as TicketsAirlineIconThinDuotone } from "../static/duotone/t.js";
import { TicketsAirlineIconLight as TicketsAirlineIconLightSharp, TicketsAirlineIconRegular as TicketsAirlineIconRegularSharp, TicketsAirlineIconSolid as TicketsAirlineIconSolidSharp, TicketsAirlineIconThin as TicketsAirlineIconThinSharp } from "../static/sharp/t.js";
import { TicketsAirlineIconLight as TicketsAirlineIconLightSharpDuotone, TicketsAirlineIconRegular as TicketsAirlineIconRegularSharpDuotone, TicketsAirlineIconSolid as TicketsAirlineIconSolidSharpDuotone, TicketsAirlineIconThin as TicketsAirlineIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TicketsAirlineIconLightClassic,
    "regular": TicketsAirlineIconRegularClassic,
    "solid": TicketsAirlineIconSolidClassic,
    "thin": TicketsAirlineIconThinClassic,
  },
  "duotone": {
    "default": TicketsAirlineIconDefaultDuotone,
    "light": TicketsAirlineIconLightDuotone,
    "regular": TicketsAirlineIconRegularDuotone,
    "thin": TicketsAirlineIconThinDuotone,
  },
  "sharp": {
    "light": TicketsAirlineIconLightSharp,
    "regular": TicketsAirlineIconRegularSharp,
    "solid": TicketsAirlineIconSolidSharp,
    "thin": TicketsAirlineIconThinSharp,
  },
  "sharp-duotone": {
    "light": TicketsAirlineIconLightSharpDuotone,
    "regular": TicketsAirlineIconRegularSharpDuotone,
    "solid": TicketsAirlineIconSolidSharpDuotone,
    "thin": TicketsAirlineIconThinSharpDuotone,
  },
};

export const TicketsAirlineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

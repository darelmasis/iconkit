import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TicketAirlineIconLight as TicketAirlineIconLightClassic, TicketAirlineIconRegular as TicketAirlineIconRegularClassic, TicketAirlineIconSolid as TicketAirlineIconSolidClassic, TicketAirlineIconThin as TicketAirlineIconThinClassic } from "../static/classic/t.js";
import { TicketAirlineIconDefault as TicketAirlineIconDefaultDuotone, TicketAirlineIconLight as TicketAirlineIconLightDuotone, TicketAirlineIconRegular as TicketAirlineIconRegularDuotone, TicketAirlineIconThin as TicketAirlineIconThinDuotone } from "../static/duotone/t.js";
import { TicketAirlineIconLight as TicketAirlineIconLightSharp, TicketAirlineIconRegular as TicketAirlineIconRegularSharp, TicketAirlineIconSolid as TicketAirlineIconSolidSharp, TicketAirlineIconThin as TicketAirlineIconThinSharp } from "../static/sharp/t.js";
import { TicketAirlineIconLight as TicketAirlineIconLightSharpDuotone, TicketAirlineIconRegular as TicketAirlineIconRegularSharpDuotone, TicketAirlineIconSolid as TicketAirlineIconSolidSharpDuotone, TicketAirlineIconThin as TicketAirlineIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TicketAirlineIconLightClassic,
    "regular": TicketAirlineIconRegularClassic,
    "solid": TicketAirlineIconSolidClassic,
    "thin": TicketAirlineIconThinClassic,
  },
  "duotone": {
    "default": TicketAirlineIconDefaultDuotone,
    "light": TicketAirlineIconLightDuotone,
    "regular": TicketAirlineIconRegularDuotone,
    "thin": TicketAirlineIconThinDuotone,
  },
  "sharp": {
    "light": TicketAirlineIconLightSharp,
    "regular": TicketAirlineIconRegularSharp,
    "solid": TicketAirlineIconSolidSharp,
    "thin": TicketAirlineIconThinSharp,
  },
  "sharp-duotone": {
    "light": TicketAirlineIconLightSharpDuotone,
    "regular": TicketAirlineIconRegularSharpDuotone,
    "solid": TicketAirlineIconSolidSharpDuotone,
    "thin": TicketAirlineIconThinSharpDuotone,
  },
};

export const TicketAirlineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

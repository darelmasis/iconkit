import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TicketAltIconLight as TicketAltIconLightClassic, TicketAltIconRegular as TicketAltIconRegularClassic, TicketAltIconSolid as TicketAltIconSolidClassic, TicketAltIconThin as TicketAltIconThinClassic } from "../static/classic/t.js";
import { TicketAltIconLight as TicketAltIconLightDuotone, TicketAltIconRegular as TicketAltIconRegularDuotone, TicketAltIconThin as TicketAltIconThinDuotone } from "../static/duotone/t.js";
import { TicketAltIconLight as TicketAltIconLightSharp, TicketAltIconRegular as TicketAltIconRegularSharp, TicketAltIconSolid as TicketAltIconSolidSharp, TicketAltIconThin as TicketAltIconThinSharp } from "../static/sharp/t.js";
import { TicketAltIconLight as TicketAltIconLightSharpDuotone, TicketAltIconRegular as TicketAltIconRegularSharpDuotone, TicketAltIconThin as TicketAltIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TicketAltIconLightClassic,
    "regular": TicketAltIconRegularClassic,
    "solid": TicketAltIconSolidClassic,
    "thin": TicketAltIconThinClassic,
  },
  "duotone": {
    "light": TicketAltIconLightDuotone,
    "regular": TicketAltIconRegularDuotone,
    "thin": TicketAltIconThinDuotone,
  },
  "sharp": {
    "light": TicketAltIconLightSharp,
    "regular": TicketAltIconRegularSharp,
    "solid": TicketAltIconSolidSharp,
    "thin": TicketAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": TicketAltIconLightSharpDuotone,
    "regular": TicketAltIconRegularSharpDuotone,
    "thin": TicketAltIconThinSharpDuotone,
  },
};

export const TicketAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

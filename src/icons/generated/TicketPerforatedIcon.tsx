import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TicketPerforatedIconLight as TicketPerforatedIconLightClassic, TicketPerforatedIconRegular as TicketPerforatedIconRegularClassic, TicketPerforatedIconSolid as TicketPerforatedIconSolidClassic, TicketPerforatedIconThin as TicketPerforatedIconThinClassic } from "../static/classic/t.js";
import { TicketPerforatedIconDefault as TicketPerforatedIconDefaultDuotone, TicketPerforatedIconLight as TicketPerforatedIconLightDuotone, TicketPerforatedIconRegular as TicketPerforatedIconRegularDuotone, TicketPerforatedIconThin as TicketPerforatedIconThinDuotone } from "../static/duotone/t.js";
import { TicketPerforatedIconLight as TicketPerforatedIconLightSharp, TicketPerforatedIconRegular as TicketPerforatedIconRegularSharp, TicketPerforatedIconSolid as TicketPerforatedIconSolidSharp, TicketPerforatedIconThin as TicketPerforatedIconThinSharp } from "../static/sharp/t.js";
import { TicketPerforatedIconLight as TicketPerforatedIconLightSharpDuotone, TicketPerforatedIconRegular as TicketPerforatedIconRegularSharpDuotone, TicketPerforatedIconSolid as TicketPerforatedIconSolidSharpDuotone, TicketPerforatedIconThin as TicketPerforatedIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TicketPerforatedIconLightClassic,
    "regular": TicketPerforatedIconRegularClassic,
    "solid": TicketPerforatedIconSolidClassic,
    "thin": TicketPerforatedIconThinClassic,
  },
  "duotone": {
    "default": TicketPerforatedIconDefaultDuotone,
    "light": TicketPerforatedIconLightDuotone,
    "regular": TicketPerforatedIconRegularDuotone,
    "thin": TicketPerforatedIconThinDuotone,
  },
  "sharp": {
    "light": TicketPerforatedIconLightSharp,
    "regular": TicketPerforatedIconRegularSharp,
    "solid": TicketPerforatedIconSolidSharp,
    "thin": TicketPerforatedIconThinSharp,
  },
  "sharp-duotone": {
    "light": TicketPerforatedIconLightSharpDuotone,
    "regular": TicketPerforatedIconRegularSharpDuotone,
    "solid": TicketPerforatedIconSolidSharpDuotone,
    "thin": TicketPerforatedIconThinSharpDuotone,
  },
};

export const TicketPerforatedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

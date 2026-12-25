import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TicketsPerforatedIconLight as TicketsPerforatedIconLightClassic, TicketsPerforatedIconRegular as TicketsPerforatedIconRegularClassic, TicketsPerforatedIconSolid as TicketsPerforatedIconSolidClassic, TicketsPerforatedIconThin as TicketsPerforatedIconThinClassic } from "../static/classic/t.js";
import { TicketsPerforatedIconDefault as TicketsPerforatedIconDefaultDuotone, TicketsPerforatedIconLight as TicketsPerforatedIconLightDuotone, TicketsPerforatedIconRegular as TicketsPerforatedIconRegularDuotone, TicketsPerforatedIconThin as TicketsPerforatedIconThinDuotone } from "../static/duotone/t.js";
import { TicketsPerforatedIconLight as TicketsPerforatedIconLightSharp, TicketsPerforatedIconRegular as TicketsPerforatedIconRegularSharp, TicketsPerforatedIconSolid as TicketsPerforatedIconSolidSharp, TicketsPerforatedIconThin as TicketsPerforatedIconThinSharp } from "../static/sharp/t.js";
import { TicketsPerforatedIconLight as TicketsPerforatedIconLightSharpDuotone, TicketsPerforatedIconRegular as TicketsPerforatedIconRegularSharpDuotone, TicketsPerforatedIconSolid as TicketsPerforatedIconSolidSharpDuotone, TicketsPerforatedIconThin as TicketsPerforatedIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TicketsPerforatedIconLightClassic,
    "regular": TicketsPerforatedIconRegularClassic,
    "solid": TicketsPerforatedIconSolidClassic,
    "thin": TicketsPerforatedIconThinClassic,
  },
  "duotone": {
    "default": TicketsPerforatedIconDefaultDuotone,
    "light": TicketsPerforatedIconLightDuotone,
    "regular": TicketsPerforatedIconRegularDuotone,
    "thin": TicketsPerforatedIconThinDuotone,
  },
  "sharp": {
    "light": TicketsPerforatedIconLightSharp,
    "regular": TicketsPerforatedIconRegularSharp,
    "solid": TicketsPerforatedIconSolidSharp,
    "thin": TicketsPerforatedIconThinSharp,
  },
  "sharp-duotone": {
    "light": TicketsPerforatedIconLightSharpDuotone,
    "regular": TicketsPerforatedIconRegularSharpDuotone,
    "solid": TicketsPerforatedIconSolidSharpDuotone,
    "thin": TicketsPerforatedIconThinSharpDuotone,
  },
};

export const TicketsPerforatedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

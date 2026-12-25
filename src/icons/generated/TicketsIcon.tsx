import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TicketsIconLight as TicketsIconLightClassic, TicketsIconRegular as TicketsIconRegularClassic, TicketsIconSolid as TicketsIconSolidClassic, TicketsIconThin as TicketsIconThinClassic } from "../static/classic/t.js";
import { TicketsIconDefault as TicketsIconDefaultDuotone, TicketsIconLight as TicketsIconLightDuotone, TicketsIconRegular as TicketsIconRegularDuotone, TicketsIconThin as TicketsIconThinDuotone } from "../static/duotone/t.js";
import { TicketsIconLight as TicketsIconLightSharp, TicketsIconRegular as TicketsIconRegularSharp, TicketsIconSolid as TicketsIconSolidSharp, TicketsIconThin as TicketsIconThinSharp } from "../static/sharp/t.js";
import { TicketsIconLight as TicketsIconLightSharpDuotone, TicketsIconRegular as TicketsIconRegularSharpDuotone, TicketsIconSolid as TicketsIconSolidSharpDuotone, TicketsIconThin as TicketsIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TicketsIconLightClassic,
    "regular": TicketsIconRegularClassic,
    "solid": TicketsIconSolidClassic,
    "thin": TicketsIconThinClassic,
  },
  "duotone": {
    "default": TicketsIconDefaultDuotone,
    "light": TicketsIconLightDuotone,
    "regular": TicketsIconRegularDuotone,
    "thin": TicketsIconThinDuotone,
  },
  "sharp": {
    "light": TicketsIconLightSharp,
    "regular": TicketsIconRegularSharp,
    "solid": TicketsIconSolidSharp,
    "thin": TicketsIconThinSharp,
  },
  "sharp-duotone": {
    "light": TicketsIconLightSharpDuotone,
    "regular": TicketsIconRegularSharpDuotone,
    "solid": TicketsIconSolidSharpDuotone,
    "thin": TicketsIconThinSharpDuotone,
  },
};

export const TicketsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TicketsSimpleIconLight as TicketsSimpleIconLightClassic, TicketsSimpleIconRegular as TicketsSimpleIconRegularClassic, TicketsSimpleIconSolid as TicketsSimpleIconSolidClassic, TicketsSimpleIconThin as TicketsSimpleIconThinClassic } from "../static/classic/t.js";
import { TicketsSimpleIconDefault as TicketsSimpleIconDefaultDuotone, TicketsSimpleIconLight as TicketsSimpleIconLightDuotone, TicketsSimpleIconRegular as TicketsSimpleIconRegularDuotone, TicketsSimpleIconThin as TicketsSimpleIconThinDuotone } from "../static/duotone/t.js";
import { TicketsSimpleIconLight as TicketsSimpleIconLightSharp, TicketsSimpleIconRegular as TicketsSimpleIconRegularSharp, TicketsSimpleIconSolid as TicketsSimpleIconSolidSharp, TicketsSimpleIconThin as TicketsSimpleIconThinSharp } from "../static/sharp/t.js";
import { TicketsSimpleIconLight as TicketsSimpleIconLightSharpDuotone, TicketsSimpleIconRegular as TicketsSimpleIconRegularSharpDuotone, TicketsSimpleIconSolid as TicketsSimpleIconSolidSharpDuotone, TicketsSimpleIconThin as TicketsSimpleIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TicketsSimpleIconLightClassic,
    "regular": TicketsSimpleIconRegularClassic,
    "solid": TicketsSimpleIconSolidClassic,
    "thin": TicketsSimpleIconThinClassic,
  },
  "duotone": {
    "default": TicketsSimpleIconDefaultDuotone,
    "light": TicketsSimpleIconLightDuotone,
    "regular": TicketsSimpleIconRegularDuotone,
    "thin": TicketsSimpleIconThinDuotone,
  },
  "sharp": {
    "light": TicketsSimpleIconLightSharp,
    "regular": TicketsSimpleIconRegularSharp,
    "solid": TicketsSimpleIconSolidSharp,
    "thin": TicketsSimpleIconThinSharp,
  },
  "sharp-duotone": {
    "light": TicketsSimpleIconLightSharpDuotone,
    "regular": TicketsSimpleIconRegularSharpDuotone,
    "solid": TicketsSimpleIconSolidSharpDuotone,
    "thin": TicketsSimpleIconThinSharpDuotone,
  },
};

export const TicketsSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

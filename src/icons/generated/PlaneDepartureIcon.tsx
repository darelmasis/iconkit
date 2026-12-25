import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlaneDepartureIconLight as PlaneDepartureIconLightClassic, PlaneDepartureIconRegular as PlaneDepartureIconRegularClassic, PlaneDepartureIconSolid as PlaneDepartureIconSolidClassic, PlaneDepartureIconThin as PlaneDepartureIconThinClassic } from "../static/classic/p.js";
import { PlaneDepartureIconDefault as PlaneDepartureIconDefaultDuotone, PlaneDepartureIconLight as PlaneDepartureIconLightDuotone, PlaneDepartureIconRegular as PlaneDepartureIconRegularDuotone, PlaneDepartureIconThin as PlaneDepartureIconThinDuotone } from "../static/duotone/p.js";
import { PlaneDepartureIconLight as PlaneDepartureIconLightSharp, PlaneDepartureIconRegular as PlaneDepartureIconRegularSharp, PlaneDepartureIconSolid as PlaneDepartureIconSolidSharp, PlaneDepartureIconThin as PlaneDepartureIconThinSharp } from "../static/sharp/p.js";
import { PlaneDepartureIconLight as PlaneDepartureIconLightSharpDuotone, PlaneDepartureIconRegular as PlaneDepartureIconRegularSharpDuotone, PlaneDepartureIconSolid as PlaneDepartureIconSolidSharpDuotone, PlaneDepartureIconThin as PlaneDepartureIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlaneDepartureIconLightClassic,
    "regular": PlaneDepartureIconRegularClassic,
    "solid": PlaneDepartureIconSolidClassic,
    "thin": PlaneDepartureIconThinClassic,
  },
  "duotone": {
    "default": PlaneDepartureIconDefaultDuotone,
    "light": PlaneDepartureIconLightDuotone,
    "regular": PlaneDepartureIconRegularDuotone,
    "thin": PlaneDepartureIconThinDuotone,
  },
  "sharp": {
    "light": PlaneDepartureIconLightSharp,
    "regular": PlaneDepartureIconRegularSharp,
    "solid": PlaneDepartureIconSolidSharp,
    "thin": PlaneDepartureIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlaneDepartureIconLightSharpDuotone,
    "regular": PlaneDepartureIconRegularSharpDuotone,
    "solid": PlaneDepartureIconSolidSharpDuotone,
    "thin": PlaneDepartureIconThinSharpDuotone,
  },
};

export const PlaneDepartureIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlanePropIconLight as PlanePropIconLightClassic, PlanePropIconRegular as PlanePropIconRegularClassic, PlanePropIconSolid as PlanePropIconSolidClassic, PlanePropIconThin as PlanePropIconThinClassic } from "../static/classic/p.js";
import { PlanePropIconDefault as PlanePropIconDefaultDuotone, PlanePropIconLight as PlanePropIconLightDuotone, PlanePropIconRegular as PlanePropIconRegularDuotone, PlanePropIconThin as PlanePropIconThinDuotone } from "../static/duotone/p.js";
import { PlanePropIconLight as PlanePropIconLightSharp, PlanePropIconRegular as PlanePropIconRegularSharp, PlanePropIconSolid as PlanePropIconSolidSharp, PlanePropIconThin as PlanePropIconThinSharp } from "../static/sharp/p.js";
import { PlanePropIconLight as PlanePropIconLightSharpDuotone, PlanePropIconRegular as PlanePropIconRegularSharpDuotone, PlanePropIconSolid as PlanePropIconSolidSharpDuotone, PlanePropIconThin as PlanePropIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlanePropIconLightClassic,
    "regular": PlanePropIconRegularClassic,
    "solid": PlanePropIconSolidClassic,
    "thin": PlanePropIconThinClassic,
  },
  "duotone": {
    "default": PlanePropIconDefaultDuotone,
    "light": PlanePropIconLightDuotone,
    "regular": PlanePropIconRegularDuotone,
    "thin": PlanePropIconThinDuotone,
  },
  "sharp": {
    "light": PlanePropIconLightSharp,
    "regular": PlanePropIconRegularSharp,
    "solid": PlanePropIconSolidSharp,
    "thin": PlanePropIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlanePropIconLightSharpDuotone,
    "regular": PlanePropIconRegularSharpDuotone,
    "solid": PlanePropIconSolidSharpDuotone,
    "thin": PlanePropIconThinSharpDuotone,
  },
};

export const PlanePropIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

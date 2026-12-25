import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlaneTailIconLight as PlaneTailIconLightClassic, PlaneTailIconRegular as PlaneTailIconRegularClassic, PlaneTailIconSolid as PlaneTailIconSolidClassic, PlaneTailIconThin as PlaneTailIconThinClassic } from "../static/classic/p.js";
import { PlaneTailIconDefault as PlaneTailIconDefaultDuotone, PlaneTailIconLight as PlaneTailIconLightDuotone, PlaneTailIconRegular as PlaneTailIconRegularDuotone, PlaneTailIconThin as PlaneTailIconThinDuotone } from "../static/duotone/p.js";
import { PlaneTailIconLight as PlaneTailIconLightSharp, PlaneTailIconRegular as PlaneTailIconRegularSharp, PlaneTailIconSolid as PlaneTailIconSolidSharp, PlaneTailIconThin as PlaneTailIconThinSharp } from "../static/sharp/p.js";
import { PlaneTailIconLight as PlaneTailIconLightSharpDuotone, PlaneTailIconRegular as PlaneTailIconRegularSharpDuotone, PlaneTailIconSolid as PlaneTailIconSolidSharpDuotone, PlaneTailIconThin as PlaneTailIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlaneTailIconLightClassic,
    "regular": PlaneTailIconRegularClassic,
    "solid": PlaneTailIconSolidClassic,
    "thin": PlaneTailIconThinClassic,
  },
  "duotone": {
    "default": PlaneTailIconDefaultDuotone,
    "light": PlaneTailIconLightDuotone,
    "regular": PlaneTailIconRegularDuotone,
    "thin": PlaneTailIconThinDuotone,
  },
  "sharp": {
    "light": PlaneTailIconLightSharp,
    "regular": PlaneTailIconRegularSharp,
    "solid": PlaneTailIconSolidSharp,
    "thin": PlaneTailIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlaneTailIconLightSharpDuotone,
    "regular": PlaneTailIconRegularSharpDuotone,
    "solid": PlaneTailIconSolidSharpDuotone,
    "thin": PlaneTailIconThinSharpDuotone,
  },
};

export const PlaneTailIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

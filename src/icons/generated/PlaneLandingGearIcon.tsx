import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlaneLandingGearIconLight as PlaneLandingGearIconLightClassic, PlaneLandingGearIconRegular as PlaneLandingGearIconRegularClassic, PlaneLandingGearIconSolid as PlaneLandingGearIconSolidClassic, PlaneLandingGearIconThin as PlaneLandingGearIconThinClassic } from "../static/classic/p.js";
import { PlaneLandingGearIconDefault as PlaneLandingGearIconDefaultDuotone, PlaneLandingGearIconLight as PlaneLandingGearIconLightDuotone, PlaneLandingGearIconRegular as PlaneLandingGearIconRegularDuotone, PlaneLandingGearIconThin as PlaneLandingGearIconThinDuotone } from "../static/duotone/p.js";
import { PlaneLandingGearIconLight as PlaneLandingGearIconLightSharp, PlaneLandingGearIconRegular as PlaneLandingGearIconRegularSharp, PlaneLandingGearIconSolid as PlaneLandingGearIconSolidSharp, PlaneLandingGearIconThin as PlaneLandingGearIconThinSharp } from "../static/sharp/p.js";
import { PlaneLandingGearIconLight as PlaneLandingGearIconLightSharpDuotone, PlaneLandingGearIconRegular as PlaneLandingGearIconRegularSharpDuotone, PlaneLandingGearIconSolid as PlaneLandingGearIconSolidSharpDuotone, PlaneLandingGearIconThin as PlaneLandingGearIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlaneLandingGearIconLightClassic,
    "regular": PlaneLandingGearIconRegularClassic,
    "solid": PlaneLandingGearIconSolidClassic,
    "thin": PlaneLandingGearIconThinClassic,
  },
  "duotone": {
    "default": PlaneLandingGearIconDefaultDuotone,
    "light": PlaneLandingGearIconLightDuotone,
    "regular": PlaneLandingGearIconRegularDuotone,
    "thin": PlaneLandingGearIconThinDuotone,
  },
  "sharp": {
    "light": PlaneLandingGearIconLightSharp,
    "regular": PlaneLandingGearIconRegularSharp,
    "solid": PlaneLandingGearIconSolidSharp,
    "thin": PlaneLandingGearIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlaneLandingGearIconLightSharpDuotone,
    "regular": PlaneLandingGearIconRegularSharpDuotone,
    "solid": PlaneLandingGearIconSolidSharpDuotone,
    "thin": PlaneLandingGearIconThinSharpDuotone,
  },
};

export const PlaneLandingGearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlaneLockIconLight as PlaneLockIconLightClassic, PlaneLockIconRegular as PlaneLockIconRegularClassic, PlaneLockIconSolid as PlaneLockIconSolidClassic, PlaneLockIconThin as PlaneLockIconThinClassic } from "../static/classic/p.js";
import { PlaneLockIconDefault as PlaneLockIconDefaultDuotone, PlaneLockIconLight as PlaneLockIconLightDuotone, PlaneLockIconRegular as PlaneLockIconRegularDuotone, PlaneLockIconThin as PlaneLockIconThinDuotone } from "../static/duotone/p.js";
import { PlaneLockIconLight as PlaneLockIconLightSharp, PlaneLockIconRegular as PlaneLockIconRegularSharp, PlaneLockIconSolid as PlaneLockIconSolidSharp, PlaneLockIconThin as PlaneLockIconThinSharp } from "../static/sharp/p.js";
import { PlaneLockIconLight as PlaneLockIconLightSharpDuotone, PlaneLockIconRegular as PlaneLockIconRegularSharpDuotone, PlaneLockIconSolid as PlaneLockIconSolidSharpDuotone, PlaneLockIconThin as PlaneLockIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlaneLockIconLightClassic,
    "regular": PlaneLockIconRegularClassic,
    "solid": PlaneLockIconSolidClassic,
    "thin": PlaneLockIconThinClassic,
  },
  "duotone": {
    "default": PlaneLockIconDefaultDuotone,
    "light": PlaneLockIconLightDuotone,
    "regular": PlaneLockIconRegularDuotone,
    "thin": PlaneLockIconThinDuotone,
  },
  "sharp": {
    "light": PlaneLockIconLightSharp,
    "regular": PlaneLockIconRegularSharp,
    "solid": PlaneLockIconSolidSharp,
    "thin": PlaneLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlaneLockIconLightSharpDuotone,
    "regular": PlaneLockIconRegularSharpDuotone,
    "solid": PlaneLockIconSolidSharpDuotone,
    "thin": PlaneLockIconThinSharpDuotone,
  },
};

export const PlaneLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

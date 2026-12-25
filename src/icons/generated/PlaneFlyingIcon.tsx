import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlaneFlyingIconLight as PlaneFlyingIconLightClassic, PlaneFlyingIconRegular as PlaneFlyingIconRegularClassic, PlaneFlyingIconSolid as PlaneFlyingIconSolidClassic, PlaneFlyingIconThin as PlaneFlyingIconThinClassic } from "../static/classic/p.js";
import { PlaneFlyingIconDefault as PlaneFlyingIconDefaultDuotone, PlaneFlyingIconLight as PlaneFlyingIconLightDuotone, PlaneFlyingIconRegular as PlaneFlyingIconRegularDuotone, PlaneFlyingIconThin as PlaneFlyingIconThinDuotone } from "../static/duotone/p.js";
import { PlaneFlyingIconLight as PlaneFlyingIconLightSharp, PlaneFlyingIconRegular as PlaneFlyingIconRegularSharp, PlaneFlyingIconSolid as PlaneFlyingIconSolidSharp, PlaneFlyingIconThin as PlaneFlyingIconThinSharp } from "../static/sharp/p.js";
import { PlaneFlyingIconLight as PlaneFlyingIconLightSharpDuotone, PlaneFlyingIconRegular as PlaneFlyingIconRegularSharpDuotone, PlaneFlyingIconSolid as PlaneFlyingIconSolidSharpDuotone, PlaneFlyingIconThin as PlaneFlyingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlaneFlyingIconLightClassic,
    "regular": PlaneFlyingIconRegularClassic,
    "solid": PlaneFlyingIconSolidClassic,
    "thin": PlaneFlyingIconThinClassic,
  },
  "duotone": {
    "default": PlaneFlyingIconDefaultDuotone,
    "light": PlaneFlyingIconLightDuotone,
    "regular": PlaneFlyingIconRegularDuotone,
    "thin": PlaneFlyingIconThinDuotone,
  },
  "sharp": {
    "light": PlaneFlyingIconLightSharp,
    "regular": PlaneFlyingIconRegularSharp,
    "solid": PlaneFlyingIconSolidSharp,
    "thin": PlaneFlyingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlaneFlyingIconLightSharpDuotone,
    "regular": PlaneFlyingIconRegularSharpDuotone,
    "solid": PlaneFlyingIconSolidSharpDuotone,
    "thin": PlaneFlyingIconThinSharpDuotone,
  },
};

export const PlaneFlyingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlaneCircleCheckIconLight as PlaneCircleCheckIconLightClassic, PlaneCircleCheckIconRegular as PlaneCircleCheckIconRegularClassic, PlaneCircleCheckIconSolid as PlaneCircleCheckIconSolidClassic, PlaneCircleCheckIconThin as PlaneCircleCheckIconThinClassic } from "../static/classic/p.js";
import { PlaneCircleCheckIconDefault as PlaneCircleCheckIconDefaultDuotone, PlaneCircleCheckIconLight as PlaneCircleCheckIconLightDuotone, PlaneCircleCheckIconRegular as PlaneCircleCheckIconRegularDuotone, PlaneCircleCheckIconThin as PlaneCircleCheckIconThinDuotone } from "../static/duotone/p.js";
import { PlaneCircleCheckIconLight as PlaneCircleCheckIconLightSharp, PlaneCircleCheckIconRegular as PlaneCircleCheckIconRegularSharp, PlaneCircleCheckIconSolid as PlaneCircleCheckIconSolidSharp, PlaneCircleCheckIconThin as PlaneCircleCheckIconThinSharp } from "../static/sharp/p.js";
import { PlaneCircleCheckIconLight as PlaneCircleCheckIconLightSharpDuotone, PlaneCircleCheckIconRegular as PlaneCircleCheckIconRegularSharpDuotone, PlaneCircleCheckIconSolid as PlaneCircleCheckIconSolidSharpDuotone, PlaneCircleCheckIconThin as PlaneCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlaneCircleCheckIconLightClassic,
    "regular": PlaneCircleCheckIconRegularClassic,
    "solid": PlaneCircleCheckIconSolidClassic,
    "thin": PlaneCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": PlaneCircleCheckIconDefaultDuotone,
    "light": PlaneCircleCheckIconLightDuotone,
    "regular": PlaneCircleCheckIconRegularDuotone,
    "thin": PlaneCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": PlaneCircleCheckIconLightSharp,
    "regular": PlaneCircleCheckIconRegularSharp,
    "solid": PlaneCircleCheckIconSolidSharp,
    "thin": PlaneCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlaneCircleCheckIconLightSharpDuotone,
    "regular": PlaneCircleCheckIconRegularSharpDuotone,
    "solid": PlaneCircleCheckIconSolidSharpDuotone,
    "thin": PlaneCircleCheckIconThinSharpDuotone,
  },
};

export const PlaneCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

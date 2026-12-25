import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlaneCircleXmarkIconLight as PlaneCircleXmarkIconLightClassic, PlaneCircleXmarkIconRegular as PlaneCircleXmarkIconRegularClassic, PlaneCircleXmarkIconSolid as PlaneCircleXmarkIconSolidClassic, PlaneCircleXmarkIconThin as PlaneCircleXmarkIconThinClassic } from "../static/classic/p.js";
import { PlaneCircleXmarkIconDefault as PlaneCircleXmarkIconDefaultDuotone, PlaneCircleXmarkIconLight as PlaneCircleXmarkIconLightDuotone, PlaneCircleXmarkIconRegular as PlaneCircleXmarkIconRegularDuotone, PlaneCircleXmarkIconThin as PlaneCircleXmarkIconThinDuotone } from "../static/duotone/p.js";
import { PlaneCircleXmarkIconLight as PlaneCircleXmarkIconLightSharp, PlaneCircleXmarkIconRegular as PlaneCircleXmarkIconRegularSharp, PlaneCircleXmarkIconSolid as PlaneCircleXmarkIconSolidSharp, PlaneCircleXmarkIconThin as PlaneCircleXmarkIconThinSharp } from "../static/sharp/p.js";
import { PlaneCircleXmarkIconLight as PlaneCircleXmarkIconLightSharpDuotone, PlaneCircleXmarkIconRegular as PlaneCircleXmarkIconRegularSharpDuotone, PlaneCircleXmarkIconSolid as PlaneCircleXmarkIconSolidSharpDuotone, PlaneCircleXmarkIconThin as PlaneCircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlaneCircleXmarkIconLightClassic,
    "regular": PlaneCircleXmarkIconRegularClassic,
    "solid": PlaneCircleXmarkIconSolidClassic,
    "thin": PlaneCircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": PlaneCircleXmarkIconDefaultDuotone,
    "light": PlaneCircleXmarkIconLightDuotone,
    "regular": PlaneCircleXmarkIconRegularDuotone,
    "thin": PlaneCircleXmarkIconThinDuotone,
  },
  "sharp": {
    "light": PlaneCircleXmarkIconLightSharp,
    "regular": PlaneCircleXmarkIconRegularSharp,
    "solid": PlaneCircleXmarkIconSolidSharp,
    "thin": PlaneCircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlaneCircleXmarkIconLightSharpDuotone,
    "regular": PlaneCircleXmarkIconRegularSharpDuotone,
    "solid": PlaneCircleXmarkIconSolidSharpDuotone,
    "thin": PlaneCircleXmarkIconThinSharpDuotone,
  },
};

export const PlaneCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

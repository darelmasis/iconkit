import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlaneAltIconLight as PlaneAltIconLightClassic, PlaneAltIconRegular as PlaneAltIconRegularClassic, PlaneAltIconSolid as PlaneAltIconSolidClassic, PlaneAltIconThin as PlaneAltIconThinClassic } from "../static/classic/p.js";
import { PlaneAltIconDefault as PlaneAltIconDefaultDuotone, PlaneAltIconLight as PlaneAltIconLightDuotone, PlaneAltIconRegular as PlaneAltIconRegularDuotone, PlaneAltIconThin as PlaneAltIconThinDuotone } from "../static/duotone/p.js";
import { PlaneAltIconLight as PlaneAltIconLightSharp, PlaneAltIconRegular as PlaneAltIconRegularSharp, PlaneAltIconSolid as PlaneAltIconSolidSharp, PlaneAltIconThin as PlaneAltIconThinSharp } from "../static/sharp/p.js";
import { PlaneAltIconLight as PlaneAltIconLightSharpDuotone, PlaneAltIconRegular as PlaneAltIconRegularSharpDuotone, PlaneAltIconSolid as PlaneAltIconSolidSharpDuotone, PlaneAltIconThin as PlaneAltIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlaneAltIconLightClassic,
    "regular": PlaneAltIconRegularClassic,
    "solid": PlaneAltIconSolidClassic,
    "thin": PlaneAltIconThinClassic,
  },
  "duotone": {
    "default": PlaneAltIconDefaultDuotone,
    "light": PlaneAltIconLightDuotone,
    "regular": PlaneAltIconRegularDuotone,
    "thin": PlaneAltIconThinDuotone,
  },
  "sharp": {
    "light": PlaneAltIconLightSharp,
    "regular": PlaneAltIconRegularSharp,
    "solid": PlaneAltIconSolidSharp,
    "thin": PlaneAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlaneAltIconLightSharpDuotone,
    "regular": PlaneAltIconRegularSharpDuotone,
    "solid": PlaneAltIconSolidSharpDuotone,
    "thin": PlaneAltIconThinSharpDuotone,
  },
};

export const PlaneAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

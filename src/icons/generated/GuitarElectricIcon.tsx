import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GuitarElectricIconLight as GuitarElectricIconLightClassic, GuitarElectricIconRegular as GuitarElectricIconRegularClassic, GuitarElectricIconSolid as GuitarElectricIconSolidClassic, GuitarElectricIconThin as GuitarElectricIconThinClassic } from "../static/classic/g.js";
import { GuitarElectricIconDefault as GuitarElectricIconDefaultDuotone, GuitarElectricIconLight as GuitarElectricIconLightDuotone, GuitarElectricIconRegular as GuitarElectricIconRegularDuotone, GuitarElectricIconThin as GuitarElectricIconThinDuotone } from "../static/duotone/g.js";
import { GuitarElectricIconLight as GuitarElectricIconLightSharp, GuitarElectricIconRegular as GuitarElectricIconRegularSharp, GuitarElectricIconSolid as GuitarElectricIconSolidSharp, GuitarElectricIconThin as GuitarElectricIconThinSharp } from "../static/sharp/g.js";
import { GuitarElectricIconLight as GuitarElectricIconLightSharpDuotone, GuitarElectricIconRegular as GuitarElectricIconRegularSharpDuotone, GuitarElectricIconSolid as GuitarElectricIconSolidSharpDuotone, GuitarElectricIconThin as GuitarElectricIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GuitarElectricIconLightClassic,
    "regular": GuitarElectricIconRegularClassic,
    "solid": GuitarElectricIconSolidClassic,
    "thin": GuitarElectricIconThinClassic,
  },
  "duotone": {
    "default": GuitarElectricIconDefaultDuotone,
    "light": GuitarElectricIconLightDuotone,
    "regular": GuitarElectricIconRegularDuotone,
    "thin": GuitarElectricIconThinDuotone,
  },
  "sharp": {
    "light": GuitarElectricIconLightSharp,
    "regular": GuitarElectricIconRegularSharp,
    "solid": GuitarElectricIconSolidSharp,
    "thin": GuitarElectricIconThinSharp,
  },
  "sharp-duotone": {
    "light": GuitarElectricIconLightSharpDuotone,
    "regular": GuitarElectricIconRegularSharpDuotone,
    "solid": GuitarElectricIconSolidSharpDuotone,
    "thin": GuitarElectricIconThinSharpDuotone,
  },
};

export const GuitarElectricIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

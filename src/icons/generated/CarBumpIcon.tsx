import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarBumpIconLight as CarBumpIconLightClassic, CarBumpIconRegular as CarBumpIconRegularClassic, CarBumpIconSolid as CarBumpIconSolidClassic, CarBumpIconThin as CarBumpIconThinClassic } from "../static/classic/c.js";
import { CarBumpIconDefault as CarBumpIconDefaultDuotone, CarBumpIconLight as CarBumpIconLightDuotone, CarBumpIconRegular as CarBumpIconRegularDuotone, CarBumpIconThin as CarBumpIconThinDuotone } from "../static/duotone/c.js";
import { CarBumpIconLight as CarBumpIconLightSharp, CarBumpIconRegular as CarBumpIconRegularSharp, CarBumpIconSolid as CarBumpIconSolidSharp, CarBumpIconThin as CarBumpIconThinSharp } from "../static/sharp/c.js";
import { CarBumpIconLight as CarBumpIconLightSharpDuotone, CarBumpIconRegular as CarBumpIconRegularSharpDuotone, CarBumpIconSolid as CarBumpIconSolidSharpDuotone, CarBumpIconThin as CarBumpIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarBumpIconLightClassic,
    "regular": CarBumpIconRegularClassic,
    "solid": CarBumpIconSolidClassic,
    "thin": CarBumpIconThinClassic,
  },
  "duotone": {
    "default": CarBumpIconDefaultDuotone,
    "light": CarBumpIconLightDuotone,
    "regular": CarBumpIconRegularDuotone,
    "thin": CarBumpIconThinDuotone,
  },
  "sharp": {
    "light": CarBumpIconLightSharp,
    "regular": CarBumpIconRegularSharp,
    "solid": CarBumpIconSolidSharp,
    "thin": CarBumpIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarBumpIconLightSharpDuotone,
    "regular": CarBumpIconRegularSharpDuotone,
    "solid": CarBumpIconSolidSharpDuotone,
    "thin": CarBumpIconThinSharpDuotone,
  },
};

export const CarBumpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

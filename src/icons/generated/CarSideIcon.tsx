import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarSideIconLight as CarSideIconLightClassic, CarSideIconRegular as CarSideIconRegularClassic, CarSideIconSolid as CarSideIconSolidClassic, CarSideIconThin as CarSideIconThinClassic } from "../static/classic/c.js";
import { CarSideIconDefault as CarSideIconDefaultDuotone, CarSideIconLight as CarSideIconLightDuotone, CarSideIconRegular as CarSideIconRegularDuotone, CarSideIconThin as CarSideIconThinDuotone } from "../static/duotone/c.js";
import { CarSideIconLight as CarSideIconLightSharp, CarSideIconRegular as CarSideIconRegularSharp, CarSideIconSolid as CarSideIconSolidSharp, CarSideIconThin as CarSideIconThinSharp } from "../static/sharp/c.js";
import { CarSideIconLight as CarSideIconLightSharpDuotone, CarSideIconRegular as CarSideIconRegularSharpDuotone, CarSideIconSolid as CarSideIconSolidSharpDuotone, CarSideIconThin as CarSideIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarSideIconLightClassic,
    "regular": CarSideIconRegularClassic,
    "solid": CarSideIconSolidClassic,
    "thin": CarSideIconThinClassic,
  },
  "duotone": {
    "default": CarSideIconDefaultDuotone,
    "light": CarSideIconLightDuotone,
    "regular": CarSideIconRegularDuotone,
    "thin": CarSideIconThinDuotone,
  },
  "sharp": {
    "light": CarSideIconLightSharp,
    "regular": CarSideIconRegularSharp,
    "solid": CarSideIconSolidSharp,
    "thin": CarSideIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarSideIconLightSharpDuotone,
    "regular": CarSideIconRegularSharpDuotone,
    "solid": CarSideIconSolidSharpDuotone,
    "thin": CarSideIconThinSharpDuotone,
  },
};

export const CarSideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

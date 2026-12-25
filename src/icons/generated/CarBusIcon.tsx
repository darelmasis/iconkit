import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarBusIconLight as CarBusIconLightClassic, CarBusIconRegular as CarBusIconRegularClassic, CarBusIconSolid as CarBusIconSolidClassic, CarBusIconThin as CarBusIconThinClassic } from "../static/classic/c.js";
import { CarBusIconDefault as CarBusIconDefaultDuotone, CarBusIconLight as CarBusIconLightDuotone, CarBusIconRegular as CarBusIconRegularDuotone, CarBusIconThin as CarBusIconThinDuotone } from "../static/duotone/c.js";
import { CarBusIconLight as CarBusIconLightSharp, CarBusIconRegular as CarBusIconRegularSharp, CarBusIconSolid as CarBusIconSolidSharp, CarBusIconThin as CarBusIconThinSharp } from "../static/sharp/c.js";
import { CarBusIconLight as CarBusIconLightSharpDuotone, CarBusIconRegular as CarBusIconRegularSharpDuotone, CarBusIconSolid as CarBusIconSolidSharpDuotone, CarBusIconThin as CarBusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarBusIconLightClassic,
    "regular": CarBusIconRegularClassic,
    "solid": CarBusIconSolidClassic,
    "thin": CarBusIconThinClassic,
  },
  "duotone": {
    "default": CarBusIconDefaultDuotone,
    "light": CarBusIconLightDuotone,
    "regular": CarBusIconRegularDuotone,
    "thin": CarBusIconThinDuotone,
  },
  "sharp": {
    "light": CarBusIconLightSharp,
    "regular": CarBusIconRegularSharp,
    "solid": CarBusIconSolidSharp,
    "thin": CarBusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarBusIconLightSharpDuotone,
    "regular": CarBusIconRegularSharpDuotone,
    "solid": CarBusIconSolidSharpDuotone,
    "thin": CarBusIconThinSharpDuotone,
  },
};

export const CarBusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

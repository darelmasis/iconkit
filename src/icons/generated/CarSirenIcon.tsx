import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarSirenIconLight as CarSirenIconLightClassic, CarSirenIconRegular as CarSirenIconRegularClassic, CarSirenIconSolid as CarSirenIconSolidClassic, CarSirenIconThin as CarSirenIconThinClassic } from "../static/classic/c.js";
import { CarSirenIconDefault as CarSirenIconDefaultDuotone, CarSirenIconLight as CarSirenIconLightDuotone, CarSirenIconRegular as CarSirenIconRegularDuotone, CarSirenIconThin as CarSirenIconThinDuotone } from "../static/duotone/c.js";
import { CarSirenIconLight as CarSirenIconLightSharp, CarSirenIconRegular as CarSirenIconRegularSharp, CarSirenIconSolid as CarSirenIconSolidSharp, CarSirenIconThin as CarSirenIconThinSharp } from "../static/sharp/c.js";
import { CarSirenIconLight as CarSirenIconLightSharpDuotone, CarSirenIconRegular as CarSirenIconRegularSharpDuotone, CarSirenIconSolid as CarSirenIconSolidSharpDuotone, CarSirenIconThin as CarSirenIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarSirenIconLightClassic,
    "regular": CarSirenIconRegularClassic,
    "solid": CarSirenIconSolidClassic,
    "thin": CarSirenIconThinClassic,
  },
  "duotone": {
    "default": CarSirenIconDefaultDuotone,
    "light": CarSirenIconLightDuotone,
    "regular": CarSirenIconRegularDuotone,
    "thin": CarSirenIconThinDuotone,
  },
  "sharp": {
    "light": CarSirenIconLightSharp,
    "regular": CarSirenIconRegularSharp,
    "solid": CarSirenIconSolidSharp,
    "thin": CarSirenIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarSirenIconLightSharpDuotone,
    "regular": CarSirenIconRegularSharpDuotone,
    "solid": CarSirenIconSolidSharpDuotone,
    "thin": CarSirenIconThinSharpDuotone,
  },
};

export const CarSirenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

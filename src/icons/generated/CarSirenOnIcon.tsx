import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarSirenOnIconLight as CarSirenOnIconLightClassic, CarSirenOnIconRegular as CarSirenOnIconRegularClassic, CarSirenOnIconSolid as CarSirenOnIconSolidClassic, CarSirenOnIconThin as CarSirenOnIconThinClassic } from "../static/classic/c.js";
import { CarSirenOnIconDefault as CarSirenOnIconDefaultDuotone, CarSirenOnIconLight as CarSirenOnIconLightDuotone, CarSirenOnIconRegular as CarSirenOnIconRegularDuotone, CarSirenOnIconThin as CarSirenOnIconThinDuotone } from "../static/duotone/c.js";
import { CarSirenOnIconLight as CarSirenOnIconLightSharp, CarSirenOnIconRegular as CarSirenOnIconRegularSharp, CarSirenOnIconSolid as CarSirenOnIconSolidSharp, CarSirenOnIconThin as CarSirenOnIconThinSharp } from "../static/sharp/c.js";
import { CarSirenOnIconLight as CarSirenOnIconLightSharpDuotone, CarSirenOnIconRegular as CarSirenOnIconRegularSharpDuotone, CarSirenOnIconSolid as CarSirenOnIconSolidSharpDuotone, CarSirenOnIconThin as CarSirenOnIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarSirenOnIconLightClassic,
    "regular": CarSirenOnIconRegularClassic,
    "solid": CarSirenOnIconSolidClassic,
    "thin": CarSirenOnIconThinClassic,
  },
  "duotone": {
    "default": CarSirenOnIconDefaultDuotone,
    "light": CarSirenOnIconLightDuotone,
    "regular": CarSirenOnIconRegularDuotone,
    "thin": CarSirenOnIconThinDuotone,
  },
  "sharp": {
    "light": CarSirenOnIconLightSharp,
    "regular": CarSirenOnIconRegularSharp,
    "solid": CarSirenOnIconSolidSharp,
    "thin": CarSirenOnIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarSirenOnIconLightSharpDuotone,
    "regular": CarSirenOnIconRegularSharpDuotone,
    "solid": CarSirenOnIconSolidSharpDuotone,
    "thin": CarSirenOnIconThinSharpDuotone,
  },
};

export const CarSirenOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

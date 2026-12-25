import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarMechanicIconLight as CarMechanicIconLightClassic, CarMechanicIconRegular as CarMechanicIconRegularClassic, CarMechanicIconSolid as CarMechanicIconSolidClassic, CarMechanicIconThin as CarMechanicIconThinClassic } from "../static/classic/c.js";
import { CarMechanicIconDefault as CarMechanicIconDefaultDuotone, CarMechanicIconLight as CarMechanicIconLightDuotone, CarMechanicIconRegular as CarMechanicIconRegularDuotone, CarMechanicIconThin as CarMechanicIconThinDuotone } from "../static/duotone/c.js";
import { CarMechanicIconLight as CarMechanicIconLightSharp, CarMechanicIconRegular as CarMechanicIconRegularSharp, CarMechanicIconSolid as CarMechanicIconSolidSharp, CarMechanicIconThin as CarMechanicIconThinSharp } from "../static/sharp/c.js";
import { CarMechanicIconLight as CarMechanicIconLightSharpDuotone, CarMechanicIconRegular as CarMechanicIconRegularSharpDuotone, CarMechanicIconSolid as CarMechanicIconSolidSharpDuotone, CarMechanicIconThin as CarMechanicIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarMechanicIconLightClassic,
    "regular": CarMechanicIconRegularClassic,
    "solid": CarMechanicIconSolidClassic,
    "thin": CarMechanicIconThinClassic,
  },
  "duotone": {
    "default": CarMechanicIconDefaultDuotone,
    "light": CarMechanicIconLightDuotone,
    "regular": CarMechanicIconRegularDuotone,
    "thin": CarMechanicIconThinDuotone,
  },
  "sharp": {
    "light": CarMechanicIconLightSharp,
    "regular": CarMechanicIconRegularSharp,
    "solid": CarMechanicIconSolidSharp,
    "thin": CarMechanicIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarMechanicIconLightSharpDuotone,
    "regular": CarMechanicIconRegularSharpDuotone,
    "solid": CarMechanicIconSolidSharpDuotone,
    "thin": CarMechanicIconThinSharpDuotone,
  },
};

export const CarMechanicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

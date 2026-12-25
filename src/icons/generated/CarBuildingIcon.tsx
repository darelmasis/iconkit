import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarBuildingIconLight as CarBuildingIconLightClassic, CarBuildingIconRegular as CarBuildingIconRegularClassic, CarBuildingIconSolid as CarBuildingIconSolidClassic, CarBuildingIconThin as CarBuildingIconThinClassic } from "../static/classic/c.js";
import { CarBuildingIconDefault as CarBuildingIconDefaultDuotone, CarBuildingIconLight as CarBuildingIconLightDuotone, CarBuildingIconRegular as CarBuildingIconRegularDuotone, CarBuildingIconThin as CarBuildingIconThinDuotone } from "../static/duotone/c.js";
import { CarBuildingIconLight as CarBuildingIconLightSharp, CarBuildingIconRegular as CarBuildingIconRegularSharp, CarBuildingIconSolid as CarBuildingIconSolidSharp, CarBuildingIconThin as CarBuildingIconThinSharp } from "../static/sharp/c.js";
import { CarBuildingIconLight as CarBuildingIconLightSharpDuotone, CarBuildingIconRegular as CarBuildingIconRegularSharpDuotone, CarBuildingIconSolid as CarBuildingIconSolidSharpDuotone, CarBuildingIconThin as CarBuildingIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarBuildingIconLightClassic,
    "regular": CarBuildingIconRegularClassic,
    "solid": CarBuildingIconSolidClassic,
    "thin": CarBuildingIconThinClassic,
  },
  "duotone": {
    "default": CarBuildingIconDefaultDuotone,
    "light": CarBuildingIconLightDuotone,
    "regular": CarBuildingIconRegularDuotone,
    "thin": CarBuildingIconThinDuotone,
  },
  "sharp": {
    "light": CarBuildingIconLightSharp,
    "regular": CarBuildingIconRegularSharp,
    "solid": CarBuildingIconSolidSharp,
    "thin": CarBuildingIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarBuildingIconLightSharpDuotone,
    "regular": CarBuildingIconRegularSharpDuotone,
    "solid": CarBuildingIconSolidSharpDuotone,
    "thin": CarBuildingIconThinSharpDuotone,
  },
};

export const CarBuildingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

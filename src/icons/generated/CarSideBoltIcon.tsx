import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarSideBoltIconLight as CarSideBoltIconLightClassic, CarSideBoltIconRegular as CarSideBoltIconRegularClassic, CarSideBoltIconSolid as CarSideBoltIconSolidClassic, CarSideBoltIconThin as CarSideBoltIconThinClassic } from "../static/classic/c.js";
import { CarSideBoltIconDefault as CarSideBoltIconDefaultDuotone, CarSideBoltIconLight as CarSideBoltIconLightDuotone, CarSideBoltIconRegular as CarSideBoltIconRegularDuotone, CarSideBoltIconThin as CarSideBoltIconThinDuotone } from "../static/duotone/c.js";
import { CarSideBoltIconLight as CarSideBoltIconLightSharp, CarSideBoltIconRegular as CarSideBoltIconRegularSharp, CarSideBoltIconSolid as CarSideBoltIconSolidSharp, CarSideBoltIconThin as CarSideBoltIconThinSharp } from "../static/sharp/c.js";
import { CarSideBoltIconLight as CarSideBoltIconLightSharpDuotone, CarSideBoltIconRegular as CarSideBoltIconRegularSharpDuotone, CarSideBoltIconSolid as CarSideBoltIconSolidSharpDuotone, CarSideBoltIconThin as CarSideBoltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarSideBoltIconLightClassic,
    "regular": CarSideBoltIconRegularClassic,
    "solid": CarSideBoltIconSolidClassic,
    "thin": CarSideBoltIconThinClassic,
  },
  "duotone": {
    "default": CarSideBoltIconDefaultDuotone,
    "light": CarSideBoltIconLightDuotone,
    "regular": CarSideBoltIconRegularDuotone,
    "thin": CarSideBoltIconThinDuotone,
  },
  "sharp": {
    "light": CarSideBoltIconLightSharp,
    "regular": CarSideBoltIconRegularSharp,
    "solid": CarSideBoltIconSolidSharp,
    "thin": CarSideBoltIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarSideBoltIconLightSharpDuotone,
    "regular": CarSideBoltIconRegularSharpDuotone,
    "solid": CarSideBoltIconSolidSharpDuotone,
    "thin": CarSideBoltIconThinSharpDuotone,
  },
};

export const CarSideBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

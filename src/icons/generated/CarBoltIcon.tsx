import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarBoltIconLight as CarBoltIconLightClassic, CarBoltIconRegular as CarBoltIconRegularClassic, CarBoltIconSolid as CarBoltIconSolidClassic, CarBoltIconThin as CarBoltIconThinClassic } from "../static/classic/c.js";
import { CarBoltIconDefault as CarBoltIconDefaultDuotone, CarBoltIconLight as CarBoltIconLightDuotone, CarBoltIconRegular as CarBoltIconRegularDuotone, CarBoltIconThin as CarBoltIconThinDuotone } from "../static/duotone/c.js";
import { CarBoltIconLight as CarBoltIconLightSharp, CarBoltIconRegular as CarBoltIconRegularSharp, CarBoltIconSolid as CarBoltIconSolidSharp, CarBoltIconThin as CarBoltIconThinSharp } from "../static/sharp/c.js";
import { CarBoltIconLight as CarBoltIconLightSharpDuotone, CarBoltIconRegular as CarBoltIconRegularSharpDuotone, CarBoltIconSolid as CarBoltIconSolidSharpDuotone, CarBoltIconThin as CarBoltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarBoltIconLightClassic,
    "regular": CarBoltIconRegularClassic,
    "solid": CarBoltIconSolidClassic,
    "thin": CarBoltIconThinClassic,
  },
  "duotone": {
    "default": CarBoltIconDefaultDuotone,
    "light": CarBoltIconLightDuotone,
    "regular": CarBoltIconRegularDuotone,
    "thin": CarBoltIconThinDuotone,
  },
  "sharp": {
    "light": CarBoltIconLightSharp,
    "regular": CarBoltIconRegularSharp,
    "solid": CarBoltIconSolidSharp,
    "thin": CarBoltIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarBoltIconLightSharpDuotone,
    "regular": CarBoltIconRegularSharpDuotone,
    "solid": CarBoltIconSolidSharpDuotone,
    "thin": CarBoltIconThinSharpDuotone,
  },
};

export const CarBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

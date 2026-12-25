import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarCircleBoltIconLight as CarCircleBoltIconLightClassic, CarCircleBoltIconRegular as CarCircleBoltIconRegularClassic, CarCircleBoltIconSolid as CarCircleBoltIconSolidClassic, CarCircleBoltIconThin as CarCircleBoltIconThinClassic } from "../static/classic/c.js";
import { CarCircleBoltIconDefault as CarCircleBoltIconDefaultDuotone, CarCircleBoltIconLight as CarCircleBoltIconLightDuotone, CarCircleBoltIconRegular as CarCircleBoltIconRegularDuotone, CarCircleBoltIconThin as CarCircleBoltIconThinDuotone } from "../static/duotone/c.js";
import { CarCircleBoltIconLight as CarCircleBoltIconLightSharp, CarCircleBoltIconRegular as CarCircleBoltIconRegularSharp, CarCircleBoltIconSolid as CarCircleBoltIconSolidSharp, CarCircleBoltIconThin as CarCircleBoltIconThinSharp } from "../static/sharp/c.js";
import { CarCircleBoltIconLight as CarCircleBoltIconLightSharpDuotone, CarCircleBoltIconRegular as CarCircleBoltIconRegularSharpDuotone, CarCircleBoltIconSolid as CarCircleBoltIconSolidSharpDuotone, CarCircleBoltIconThin as CarCircleBoltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarCircleBoltIconLightClassic,
    "regular": CarCircleBoltIconRegularClassic,
    "solid": CarCircleBoltIconSolidClassic,
    "thin": CarCircleBoltIconThinClassic,
  },
  "duotone": {
    "default": CarCircleBoltIconDefaultDuotone,
    "light": CarCircleBoltIconLightDuotone,
    "regular": CarCircleBoltIconRegularDuotone,
    "thin": CarCircleBoltIconThinDuotone,
  },
  "sharp": {
    "light": CarCircleBoltIconLightSharp,
    "regular": CarCircleBoltIconRegularSharp,
    "solid": CarCircleBoltIconSolidSharp,
    "thin": CarCircleBoltIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarCircleBoltIconLightSharpDuotone,
    "regular": CarCircleBoltIconRegularSharpDuotone,
    "solid": CarCircleBoltIconSolidSharpDuotone,
    "thin": CarCircleBoltIconThinSharpDuotone,
  },
};

export const CarCircleBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

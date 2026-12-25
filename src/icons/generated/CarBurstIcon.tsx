import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarBurstIconLight as CarBurstIconLightClassic, CarBurstIconRegular as CarBurstIconRegularClassic, CarBurstIconSolid as CarBurstIconSolidClassic, CarBurstIconThin as CarBurstIconThinClassic } from "../static/classic/c.js";
import { CarBurstIconDefault as CarBurstIconDefaultDuotone, CarBurstIconLight as CarBurstIconLightDuotone, CarBurstIconRegular as CarBurstIconRegularDuotone, CarBurstIconThin as CarBurstIconThinDuotone } from "../static/duotone/c.js";
import { CarBurstIconLight as CarBurstIconLightSharp, CarBurstIconRegular as CarBurstIconRegularSharp, CarBurstIconSolid as CarBurstIconSolidSharp, CarBurstIconThin as CarBurstIconThinSharp } from "../static/sharp/c.js";
import { CarBurstIconLight as CarBurstIconLightSharpDuotone, CarBurstIconRegular as CarBurstIconRegularSharpDuotone, CarBurstIconSolid as CarBurstIconSolidSharpDuotone, CarBurstIconThin as CarBurstIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarBurstIconLightClassic,
    "regular": CarBurstIconRegularClassic,
    "solid": CarBurstIconSolidClassic,
    "thin": CarBurstIconThinClassic,
  },
  "duotone": {
    "default": CarBurstIconDefaultDuotone,
    "light": CarBurstIconLightDuotone,
    "regular": CarBurstIconRegularDuotone,
    "thin": CarBurstIconThinDuotone,
  },
  "sharp": {
    "light": CarBurstIconLightSharp,
    "regular": CarBurstIconRegularSharp,
    "solid": CarBurstIconSolidSharp,
    "thin": CarBurstIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarBurstIconLightSharpDuotone,
    "regular": CarBurstIconRegularSharpDuotone,
    "solid": CarBurstIconSolidSharpDuotone,
    "thin": CarBurstIconThinSharpDuotone,
  },
};

export const CarBurstIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarAltIconLight as CarAltIconLightClassic, CarAltIconRegular as CarAltIconRegularClassic, CarAltIconSolid as CarAltIconSolidClassic, CarAltIconThin as CarAltIconThinClassic } from "../static/classic/c.js";
import { CarAltIconDefault as CarAltIconDefaultDuotone, CarAltIconLight as CarAltIconLightDuotone, CarAltIconRegular as CarAltIconRegularDuotone, CarAltIconThin as CarAltIconThinDuotone } from "../static/duotone/c.js";
import { CarAltIconLight as CarAltIconLightSharp, CarAltIconRegular as CarAltIconRegularSharp, CarAltIconSolid as CarAltIconSolidSharp, CarAltIconThin as CarAltIconThinSharp } from "../static/sharp/c.js";
import { CarAltIconLight as CarAltIconLightSharpDuotone, CarAltIconRegular as CarAltIconRegularSharpDuotone, CarAltIconSolid as CarAltIconSolidSharpDuotone, CarAltIconThin as CarAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarAltIconLightClassic,
    "regular": CarAltIconRegularClassic,
    "solid": CarAltIconSolidClassic,
    "thin": CarAltIconThinClassic,
  },
  "duotone": {
    "default": CarAltIconDefaultDuotone,
    "light": CarAltIconLightDuotone,
    "regular": CarAltIconRegularDuotone,
    "thin": CarAltIconThinDuotone,
  },
  "sharp": {
    "light": CarAltIconLightSharp,
    "regular": CarAltIconRegularSharp,
    "solid": CarAltIconSolidSharp,
    "thin": CarAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarAltIconLightSharpDuotone,
    "regular": CarAltIconRegularSharpDuotone,
    "solid": CarAltIconSolidSharpDuotone,
    "thin": CarAltIconThinSharpDuotone,
  },
};

export const CarAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

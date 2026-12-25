import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaravanAltIconLight as CaravanAltIconLightClassic, CaravanAltIconRegular as CaravanAltIconRegularClassic, CaravanAltIconSolid as CaravanAltIconSolidClassic, CaravanAltIconThin as CaravanAltIconThinClassic } from "../static/classic/c.js";
import { CaravanAltIconDefault as CaravanAltIconDefaultDuotone, CaravanAltIconLight as CaravanAltIconLightDuotone, CaravanAltIconRegular as CaravanAltIconRegularDuotone, CaravanAltIconThin as CaravanAltIconThinDuotone } from "../static/duotone/c.js";
import { CaravanAltIconLight as CaravanAltIconLightSharp, CaravanAltIconRegular as CaravanAltIconRegularSharp, CaravanAltIconSolid as CaravanAltIconSolidSharp, CaravanAltIconThin as CaravanAltIconThinSharp } from "../static/sharp/c.js";
import { CaravanAltIconLight as CaravanAltIconLightSharpDuotone, CaravanAltIconRegular as CaravanAltIconRegularSharpDuotone, CaravanAltIconSolid as CaravanAltIconSolidSharpDuotone, CaravanAltIconThin as CaravanAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaravanAltIconLightClassic,
    "regular": CaravanAltIconRegularClassic,
    "solid": CaravanAltIconSolidClassic,
    "thin": CaravanAltIconThinClassic,
  },
  "duotone": {
    "default": CaravanAltIconDefaultDuotone,
    "light": CaravanAltIconLightDuotone,
    "regular": CaravanAltIconRegularDuotone,
    "thin": CaravanAltIconThinDuotone,
  },
  "sharp": {
    "light": CaravanAltIconLightSharp,
    "regular": CaravanAltIconRegularSharp,
    "solid": CaravanAltIconSolidSharp,
    "thin": CaravanAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaravanAltIconLightSharpDuotone,
    "regular": CaravanAltIconRegularSharpDuotone,
    "solid": CaravanAltIconSolidSharpDuotone,
    "thin": CaravanAltIconThinSharpDuotone,
  },
};

export const CaravanAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

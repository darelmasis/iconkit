import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaravanIconLight as CaravanIconLightClassic, CaravanIconRegular as CaravanIconRegularClassic, CaravanIconSolid as CaravanIconSolidClassic, CaravanIconThin as CaravanIconThinClassic } from "../static/classic/c.js";
import { CaravanIconDefault as CaravanIconDefaultDuotone, CaravanIconLight as CaravanIconLightDuotone, CaravanIconRegular as CaravanIconRegularDuotone, CaravanIconThin as CaravanIconThinDuotone } from "../static/duotone/c.js";
import { CaravanIconLight as CaravanIconLightSharp, CaravanIconRegular as CaravanIconRegularSharp, CaravanIconSolid as CaravanIconSolidSharp, CaravanIconThin as CaravanIconThinSharp } from "../static/sharp/c.js";
import { CaravanIconLight as CaravanIconLightSharpDuotone, CaravanIconRegular as CaravanIconRegularSharpDuotone, CaravanIconSolid as CaravanIconSolidSharpDuotone, CaravanIconThin as CaravanIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaravanIconLightClassic,
    "regular": CaravanIconRegularClassic,
    "solid": CaravanIconSolidClassic,
    "thin": CaravanIconThinClassic,
  },
  "duotone": {
    "default": CaravanIconDefaultDuotone,
    "light": CaravanIconLightDuotone,
    "regular": CaravanIconRegularDuotone,
    "thin": CaravanIconThinDuotone,
  },
  "sharp": {
    "light": CaravanIconLightSharp,
    "regular": CaravanIconRegularSharp,
    "solid": CaravanIconSolidSharp,
    "thin": CaravanIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaravanIconLightSharpDuotone,
    "regular": CaravanIconRegularSharpDuotone,
    "solid": CaravanIconSolidSharpDuotone,
    "thin": CaravanIconThinSharpDuotone,
  },
};

export const CaravanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

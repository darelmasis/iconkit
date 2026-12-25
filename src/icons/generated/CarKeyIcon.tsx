import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarKeyIconLight as CarKeyIconLightClassic, CarKeyIconRegular as CarKeyIconRegularClassic, CarKeyIconSolid as CarKeyIconSolidClassic, CarKeyIconThin as CarKeyIconThinClassic } from "../static/classic/c.js";
import { CarKeyIconDefault as CarKeyIconDefaultDuotone, CarKeyIconLight as CarKeyIconLightDuotone, CarKeyIconRegular as CarKeyIconRegularDuotone, CarKeyIconThin as CarKeyIconThinDuotone } from "../static/duotone/c.js";
import { CarKeyIconLight as CarKeyIconLightSharp, CarKeyIconRegular as CarKeyIconRegularSharp, CarKeyIconSolid as CarKeyIconSolidSharp, CarKeyIconThin as CarKeyIconThinSharp } from "../static/sharp/c.js";
import { CarKeyIconLight as CarKeyIconLightSharpDuotone, CarKeyIconRegular as CarKeyIconRegularSharpDuotone, CarKeyIconSolid as CarKeyIconSolidSharpDuotone, CarKeyIconThin as CarKeyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarKeyIconLightClassic,
    "regular": CarKeyIconRegularClassic,
    "solid": CarKeyIconSolidClassic,
    "thin": CarKeyIconThinClassic,
  },
  "duotone": {
    "default": CarKeyIconDefaultDuotone,
    "light": CarKeyIconLightDuotone,
    "regular": CarKeyIconRegularDuotone,
    "thin": CarKeyIconThinDuotone,
  },
  "sharp": {
    "light": CarKeyIconLightSharp,
    "regular": CarKeyIconRegularSharp,
    "solid": CarKeyIconSolidSharp,
    "thin": CarKeyIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarKeyIconLightSharpDuotone,
    "regular": CarKeyIconRegularSharpDuotone,
    "solid": CarKeyIconSolidSharpDuotone,
    "thin": CarKeyIconThinSharpDuotone,
  },
};

export const CarKeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

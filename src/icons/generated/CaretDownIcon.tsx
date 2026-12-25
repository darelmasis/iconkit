import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaretDownIconLight as CaretDownIconLightClassic, CaretDownIconRegular as CaretDownIconRegularClassic, CaretDownIconSolid as CaretDownIconSolidClassic, CaretDownIconThin as CaretDownIconThinClassic } from "../static/classic/c.js";
import { CaretDownIconLight as CaretDownIconLightDuotone, CaretDownIconRegular as CaretDownIconRegularDuotone, CaretDownIconThin as CaretDownIconThinDuotone } from "../static/duotone/c.js";
import { CaretDownIconRegular as CaretDownIconRegularPixel } from "../static/pixel/c.js";
import { CaretDownIconLight as CaretDownIconLightSharp, CaretDownIconRegular as CaretDownIconRegularSharp, CaretDownIconSolid as CaretDownIconSolidSharp, CaretDownIconThin as CaretDownIconThinSharp } from "../static/sharp/c.js";
import { CaretDownIconLight as CaretDownIconLightSharpDuotone, CaretDownIconRegular as CaretDownIconRegularSharpDuotone, CaretDownIconThin as CaretDownIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaretDownIconLightClassic,
    "regular": CaretDownIconRegularClassic,
    "solid": CaretDownIconSolidClassic,
    "thin": CaretDownIconThinClassic,
  },
  "duotone": {
    "light": CaretDownIconLightDuotone,
    "regular": CaretDownIconRegularDuotone,
    "thin": CaretDownIconThinDuotone,
  },
  "pixel": {
    "regular": CaretDownIconRegularPixel,
  },
  "sharp": {
    "light": CaretDownIconLightSharp,
    "regular": CaretDownIconRegularSharp,
    "solid": CaretDownIconSolidSharp,
    "thin": CaretDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaretDownIconLightSharpDuotone,
    "regular": CaretDownIconRegularSharpDuotone,
    "thin": CaretDownIconThinSharpDuotone,
  },
};

export const CaretDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

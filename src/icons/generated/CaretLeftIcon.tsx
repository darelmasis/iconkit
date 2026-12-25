import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaretLeftIconLight as CaretLeftIconLightClassic, CaretLeftIconRegular as CaretLeftIconRegularClassic, CaretLeftIconSolid as CaretLeftIconSolidClassic, CaretLeftIconThin as CaretLeftIconThinClassic } from "../static/classic/c.js";
import { CaretLeftIconLight as CaretLeftIconLightDuotone, CaretLeftIconRegular as CaretLeftIconRegularDuotone, CaretLeftIconThin as CaretLeftIconThinDuotone } from "../static/duotone/c.js";
import { CaretLeftIconRegular as CaretLeftIconRegularPixel } from "../static/pixel/c.js";
import { CaretLeftIconLight as CaretLeftIconLightSharp, CaretLeftIconRegular as CaretLeftIconRegularSharp, CaretLeftIconSolid as CaretLeftIconSolidSharp, CaretLeftIconThin as CaretLeftIconThinSharp } from "../static/sharp/c.js";
import { CaretLeftIconLight as CaretLeftIconLightSharpDuotone, CaretLeftIconRegular as CaretLeftIconRegularSharpDuotone, CaretLeftIconThin as CaretLeftIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaretLeftIconLightClassic,
    "regular": CaretLeftIconRegularClassic,
    "solid": CaretLeftIconSolidClassic,
    "thin": CaretLeftIconThinClassic,
  },
  "duotone": {
    "light": CaretLeftIconLightDuotone,
    "regular": CaretLeftIconRegularDuotone,
    "thin": CaretLeftIconThinDuotone,
  },
  "pixel": {
    "regular": CaretLeftIconRegularPixel,
  },
  "sharp": {
    "light": CaretLeftIconLightSharp,
    "regular": CaretLeftIconRegularSharp,
    "solid": CaretLeftIconSolidSharp,
    "thin": CaretLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaretLeftIconLightSharpDuotone,
    "regular": CaretLeftIconRegularSharpDuotone,
    "thin": CaretLeftIconThinSharpDuotone,
  },
};

export const CaretLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

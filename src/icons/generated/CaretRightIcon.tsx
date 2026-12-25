import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaretRightIconLight as CaretRightIconLightClassic, CaretRightIconRegular as CaretRightIconRegularClassic, CaretRightIconSolid as CaretRightIconSolidClassic, CaretRightIconThin as CaretRightIconThinClassic } from "../static/classic/c.js";
import { CaretRightIconLight as CaretRightIconLightDuotone, CaretRightIconRegular as CaretRightIconRegularDuotone, CaretRightIconThin as CaretRightIconThinDuotone } from "../static/duotone/c.js";
import { CaretRightIconRegular as CaretRightIconRegularPixel } from "../static/pixel/c.js";
import { CaretRightIconLight as CaretRightIconLightSharp, CaretRightIconRegular as CaretRightIconRegularSharp, CaretRightIconSolid as CaretRightIconSolidSharp, CaretRightIconThin as CaretRightIconThinSharp } from "../static/sharp/c.js";
import { CaretRightIconLight as CaretRightIconLightSharpDuotone, CaretRightIconRegular as CaretRightIconRegularSharpDuotone, CaretRightIconThin as CaretRightIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaretRightIconLightClassic,
    "regular": CaretRightIconRegularClassic,
    "solid": CaretRightIconSolidClassic,
    "thin": CaretRightIconThinClassic,
  },
  "duotone": {
    "light": CaretRightIconLightDuotone,
    "regular": CaretRightIconRegularDuotone,
    "thin": CaretRightIconThinDuotone,
  },
  "pixel": {
    "regular": CaretRightIconRegularPixel,
  },
  "sharp": {
    "light": CaretRightIconLightSharp,
    "regular": CaretRightIconRegularSharp,
    "solid": CaretRightIconSolidSharp,
    "thin": CaretRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaretRightIconLightSharpDuotone,
    "regular": CaretRightIconRegularSharpDuotone,
    "thin": CaretRightIconThinSharpDuotone,
  },
};

export const CaretRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

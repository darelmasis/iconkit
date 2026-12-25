import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaretLargeLeftIconLight as CaretLargeLeftIconLightClassic, CaretLargeLeftIconRegular as CaretLargeLeftIconRegularClassic, CaretLargeLeftIconSolid as CaretLargeLeftIconSolidClassic, CaretLargeLeftIconThin as CaretLargeLeftIconThinClassic } from "../static/classic/c.js";
import { CaretLargeLeftIconLight as CaretLargeLeftIconLightDuotone, CaretLargeLeftIconRegular as CaretLargeLeftIconRegularDuotone, CaretLargeLeftIconThin as CaretLargeLeftIconThinDuotone } from "../static/duotone/c.js";
import { CaretLargeLeftIconLight as CaretLargeLeftIconLightSharp, CaretLargeLeftIconRegular as CaretLargeLeftIconRegularSharp, CaretLargeLeftIconSolid as CaretLargeLeftIconSolidSharp, CaretLargeLeftIconThin as CaretLargeLeftIconThinSharp } from "../static/sharp/c.js";
import { CaretLargeLeftIconLight as CaretLargeLeftIconLightSharpDuotone, CaretLargeLeftIconRegular as CaretLargeLeftIconRegularSharpDuotone, CaretLargeLeftIconThin as CaretLargeLeftIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaretLargeLeftIconLightClassic,
    "regular": CaretLargeLeftIconRegularClassic,
    "solid": CaretLargeLeftIconSolidClassic,
    "thin": CaretLargeLeftIconThinClassic,
  },
  "duotone": {
    "light": CaretLargeLeftIconLightDuotone,
    "regular": CaretLargeLeftIconRegularDuotone,
    "thin": CaretLargeLeftIconThinDuotone,
  },
  "sharp": {
    "light": CaretLargeLeftIconLightSharp,
    "regular": CaretLargeLeftIconRegularSharp,
    "solid": CaretLargeLeftIconSolidSharp,
    "thin": CaretLargeLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaretLargeLeftIconLightSharpDuotone,
    "regular": CaretLargeLeftIconRegularSharpDuotone,
    "thin": CaretLargeLeftIconThinSharpDuotone,
  },
};

export const CaretLargeLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

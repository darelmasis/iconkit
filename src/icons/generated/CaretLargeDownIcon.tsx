import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaretLargeDownIconLight as CaretLargeDownIconLightClassic, CaretLargeDownIconRegular as CaretLargeDownIconRegularClassic, CaretLargeDownIconSolid as CaretLargeDownIconSolidClassic, CaretLargeDownIconThin as CaretLargeDownIconThinClassic } from "../static/classic/c.js";
import { CaretLargeDownIconLight as CaretLargeDownIconLightDuotone, CaretLargeDownIconRegular as CaretLargeDownIconRegularDuotone, CaretLargeDownIconThin as CaretLargeDownIconThinDuotone } from "../static/duotone/c.js";
import { CaretLargeDownIconLight as CaretLargeDownIconLightSharp, CaretLargeDownIconRegular as CaretLargeDownIconRegularSharp, CaretLargeDownIconSolid as CaretLargeDownIconSolidSharp, CaretLargeDownIconThin as CaretLargeDownIconThinSharp } from "../static/sharp/c.js";
import { CaretLargeDownIconLight as CaretLargeDownIconLightSharpDuotone, CaretLargeDownIconRegular as CaretLargeDownIconRegularSharpDuotone, CaretLargeDownIconThin as CaretLargeDownIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaretLargeDownIconLightClassic,
    "regular": CaretLargeDownIconRegularClassic,
    "solid": CaretLargeDownIconSolidClassic,
    "thin": CaretLargeDownIconThinClassic,
  },
  "duotone": {
    "light": CaretLargeDownIconLightDuotone,
    "regular": CaretLargeDownIconRegularDuotone,
    "thin": CaretLargeDownIconThinDuotone,
  },
  "sharp": {
    "light": CaretLargeDownIconLightSharp,
    "regular": CaretLargeDownIconRegularSharp,
    "solid": CaretLargeDownIconSolidSharp,
    "thin": CaretLargeDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaretLargeDownIconLightSharpDuotone,
    "regular": CaretLargeDownIconRegularSharpDuotone,
    "thin": CaretLargeDownIconThinSharpDuotone,
  },
};

export const CaretLargeDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaretLargeRightIconLight as CaretLargeRightIconLightClassic, CaretLargeRightIconRegular as CaretLargeRightIconRegularClassic, CaretLargeRightIconSolid as CaretLargeRightIconSolidClassic, CaretLargeRightIconThin as CaretLargeRightIconThinClassic } from "../static/classic/c.js";
import { CaretLargeRightIconLight as CaretLargeRightIconLightDuotone, CaretLargeRightIconRegular as CaretLargeRightIconRegularDuotone, CaretLargeRightIconThin as CaretLargeRightIconThinDuotone } from "../static/duotone/c.js";
import { CaretLargeRightIconLight as CaretLargeRightIconLightSharp, CaretLargeRightIconRegular as CaretLargeRightIconRegularSharp, CaretLargeRightIconSolid as CaretLargeRightIconSolidSharp, CaretLargeRightIconThin as CaretLargeRightIconThinSharp } from "../static/sharp/c.js";
import { CaretLargeRightIconLight as CaretLargeRightIconLightSharpDuotone, CaretLargeRightIconRegular as CaretLargeRightIconRegularSharpDuotone, CaretLargeRightIconThin as CaretLargeRightIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaretLargeRightIconLightClassic,
    "regular": CaretLargeRightIconRegularClassic,
    "solid": CaretLargeRightIconSolidClassic,
    "thin": CaretLargeRightIconThinClassic,
  },
  "duotone": {
    "light": CaretLargeRightIconLightDuotone,
    "regular": CaretLargeRightIconRegularDuotone,
    "thin": CaretLargeRightIconThinDuotone,
  },
  "sharp": {
    "light": CaretLargeRightIconLightSharp,
    "regular": CaretLargeRightIconRegularSharp,
    "solid": CaretLargeRightIconSolidSharp,
    "thin": CaretLargeRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaretLargeRightIconLightSharpDuotone,
    "regular": CaretLargeRightIconRegularSharpDuotone,
    "thin": CaretLargeRightIconThinSharpDuotone,
  },
};

export const CaretLargeRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

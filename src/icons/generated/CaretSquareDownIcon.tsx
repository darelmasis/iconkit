import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaretSquareDownIconLight as CaretSquareDownIconLightClassic, CaretSquareDownIconRegular as CaretSquareDownIconRegularClassic, CaretSquareDownIconSolid as CaretSquareDownIconSolidClassic, CaretSquareDownIconThin as CaretSquareDownIconThinClassic } from "../static/classic/c.js";
import { CaretSquareDownIconDefault as CaretSquareDownIconDefaultDuotone, CaretSquareDownIconLight as CaretSquareDownIconLightDuotone, CaretSquareDownIconRegular as CaretSquareDownIconRegularDuotone, CaretSquareDownIconThin as CaretSquareDownIconThinDuotone } from "../static/duotone/c.js";
import { CaretSquareDownIconLight as CaretSquareDownIconLightSharp, CaretSquareDownIconRegular as CaretSquareDownIconRegularSharp, CaretSquareDownIconSolid as CaretSquareDownIconSolidSharp, CaretSquareDownIconThin as CaretSquareDownIconThinSharp } from "../static/sharp/c.js";
import { CaretSquareDownIconLight as CaretSquareDownIconLightSharpDuotone, CaretSquareDownIconRegular as CaretSquareDownIconRegularSharpDuotone, CaretSquareDownIconSolid as CaretSquareDownIconSolidSharpDuotone, CaretSquareDownIconThin as CaretSquareDownIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaretSquareDownIconLightClassic,
    "regular": CaretSquareDownIconRegularClassic,
    "solid": CaretSquareDownIconSolidClassic,
    "thin": CaretSquareDownIconThinClassic,
  },
  "duotone": {
    "default": CaretSquareDownIconDefaultDuotone,
    "light": CaretSquareDownIconLightDuotone,
    "regular": CaretSquareDownIconRegularDuotone,
    "thin": CaretSquareDownIconThinDuotone,
  },
  "sharp": {
    "light": CaretSquareDownIconLightSharp,
    "regular": CaretSquareDownIconRegularSharp,
    "solid": CaretSquareDownIconSolidSharp,
    "thin": CaretSquareDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaretSquareDownIconLightSharpDuotone,
    "regular": CaretSquareDownIconRegularSharpDuotone,
    "solid": CaretSquareDownIconSolidSharpDuotone,
    "thin": CaretSquareDownIconThinSharpDuotone,
  },
};

export const CaretSquareDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

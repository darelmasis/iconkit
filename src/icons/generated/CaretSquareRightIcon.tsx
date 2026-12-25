import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaretSquareRightIconLight as CaretSquareRightIconLightClassic, CaretSquareRightIconRegular as CaretSquareRightIconRegularClassic, CaretSquareRightIconSolid as CaretSquareRightIconSolidClassic, CaretSquareRightIconThin as CaretSquareRightIconThinClassic } from "../static/classic/c.js";
import { CaretSquareRightIconDefault as CaretSquareRightIconDefaultDuotone, CaretSquareRightIconLight as CaretSquareRightIconLightDuotone, CaretSquareRightIconRegular as CaretSquareRightIconRegularDuotone, CaretSquareRightIconThin as CaretSquareRightIconThinDuotone } from "../static/duotone/c.js";
import { CaretSquareRightIconLight as CaretSquareRightIconLightSharp, CaretSquareRightIconRegular as CaretSquareRightIconRegularSharp, CaretSquareRightIconSolid as CaretSquareRightIconSolidSharp, CaretSquareRightIconThin as CaretSquareRightIconThinSharp } from "../static/sharp/c.js";
import { CaretSquareRightIconLight as CaretSquareRightIconLightSharpDuotone, CaretSquareRightIconRegular as CaretSquareRightIconRegularSharpDuotone, CaretSquareRightIconSolid as CaretSquareRightIconSolidSharpDuotone, CaretSquareRightIconThin as CaretSquareRightIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaretSquareRightIconLightClassic,
    "regular": CaretSquareRightIconRegularClassic,
    "solid": CaretSquareRightIconSolidClassic,
    "thin": CaretSquareRightIconThinClassic,
  },
  "duotone": {
    "default": CaretSquareRightIconDefaultDuotone,
    "light": CaretSquareRightIconLightDuotone,
    "regular": CaretSquareRightIconRegularDuotone,
    "thin": CaretSquareRightIconThinDuotone,
  },
  "sharp": {
    "light": CaretSquareRightIconLightSharp,
    "regular": CaretSquareRightIconRegularSharp,
    "solid": CaretSquareRightIconSolidSharp,
    "thin": CaretSquareRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaretSquareRightIconLightSharpDuotone,
    "regular": CaretSquareRightIconRegularSharpDuotone,
    "solid": CaretSquareRightIconSolidSharpDuotone,
    "thin": CaretSquareRightIconThinSharpDuotone,
  },
};

export const CaretSquareRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaretSquareLeftIconLight as CaretSquareLeftIconLightClassic, CaretSquareLeftIconRegular as CaretSquareLeftIconRegularClassic, CaretSquareLeftIconSolid as CaretSquareLeftIconSolidClassic, CaretSquareLeftIconThin as CaretSquareLeftIconThinClassic } from "../static/classic/c.js";
import { CaretSquareLeftIconDefault as CaretSquareLeftIconDefaultDuotone, CaretSquareLeftIconLight as CaretSquareLeftIconLightDuotone, CaretSquareLeftIconRegular as CaretSquareLeftIconRegularDuotone, CaretSquareLeftIconThin as CaretSquareLeftIconThinDuotone } from "../static/duotone/c.js";
import { CaretSquareLeftIconLight as CaretSquareLeftIconLightSharp, CaretSquareLeftIconRegular as CaretSquareLeftIconRegularSharp, CaretSquareLeftIconSolid as CaretSquareLeftIconSolidSharp, CaretSquareLeftIconThin as CaretSquareLeftIconThinSharp } from "../static/sharp/c.js";
import { CaretSquareLeftIconLight as CaretSquareLeftIconLightSharpDuotone, CaretSquareLeftIconRegular as CaretSquareLeftIconRegularSharpDuotone, CaretSquareLeftIconSolid as CaretSquareLeftIconSolidSharpDuotone, CaretSquareLeftIconThin as CaretSquareLeftIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaretSquareLeftIconLightClassic,
    "regular": CaretSquareLeftIconRegularClassic,
    "solid": CaretSquareLeftIconSolidClassic,
    "thin": CaretSquareLeftIconThinClassic,
  },
  "duotone": {
    "default": CaretSquareLeftIconDefaultDuotone,
    "light": CaretSquareLeftIconLightDuotone,
    "regular": CaretSquareLeftIconRegularDuotone,
    "thin": CaretSquareLeftIconThinDuotone,
  },
  "sharp": {
    "light": CaretSquareLeftIconLightSharp,
    "regular": CaretSquareLeftIconRegularSharp,
    "solid": CaretSquareLeftIconSolidSharp,
    "thin": CaretSquareLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaretSquareLeftIconLightSharpDuotone,
    "regular": CaretSquareLeftIconRegularSharpDuotone,
    "solid": CaretSquareLeftIconSolidSharpDuotone,
    "thin": CaretSquareLeftIconThinSharpDuotone,
  },
};

export const CaretSquareLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

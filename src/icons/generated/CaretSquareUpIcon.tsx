import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaretSquareUpIconLight as CaretSquareUpIconLightClassic, CaretSquareUpIconRegular as CaretSquareUpIconRegularClassic, CaretSquareUpIconSolid as CaretSquareUpIconSolidClassic, CaretSquareUpIconThin as CaretSquareUpIconThinClassic } from "../static/classic/c.js";
import { CaretSquareUpIconDefault as CaretSquareUpIconDefaultDuotone, CaretSquareUpIconLight as CaretSquareUpIconLightDuotone, CaretSquareUpIconRegular as CaretSquareUpIconRegularDuotone, CaretSquareUpIconThin as CaretSquareUpIconThinDuotone } from "../static/duotone/c.js";
import { CaretSquareUpIconLight as CaretSquareUpIconLightSharp, CaretSquareUpIconRegular as CaretSquareUpIconRegularSharp, CaretSquareUpIconSolid as CaretSquareUpIconSolidSharp, CaretSquareUpIconThin as CaretSquareUpIconThinSharp } from "../static/sharp/c.js";
import { CaretSquareUpIconLight as CaretSquareUpIconLightSharpDuotone, CaretSquareUpIconRegular as CaretSquareUpIconRegularSharpDuotone, CaretSquareUpIconSolid as CaretSquareUpIconSolidSharpDuotone, CaretSquareUpIconThin as CaretSquareUpIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaretSquareUpIconLightClassic,
    "regular": CaretSquareUpIconRegularClassic,
    "solid": CaretSquareUpIconSolidClassic,
    "thin": CaretSquareUpIconThinClassic,
  },
  "duotone": {
    "default": CaretSquareUpIconDefaultDuotone,
    "light": CaretSquareUpIconLightDuotone,
    "regular": CaretSquareUpIconRegularDuotone,
    "thin": CaretSquareUpIconThinDuotone,
  },
  "sharp": {
    "light": CaretSquareUpIconLightSharp,
    "regular": CaretSquareUpIconRegularSharp,
    "solid": CaretSquareUpIconSolidSharp,
    "thin": CaretSquareUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaretSquareUpIconLightSharpDuotone,
    "regular": CaretSquareUpIconRegularSharpDuotone,
    "solid": CaretSquareUpIconSolidSharpDuotone,
    "thin": CaretSquareUpIconThinSharpDuotone,
  },
};

export const CaretSquareUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

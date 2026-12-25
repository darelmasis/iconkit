import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarrotIconLight as CarrotIconLightClassic, CarrotIconRegular as CarrotIconRegularClassic, CarrotIconSolid as CarrotIconSolidClassic, CarrotIconThin as CarrotIconThinClassic } from "../static/classic/c.js";
import { CarrotIconDefault as CarrotIconDefaultDuotone, CarrotIconLight as CarrotIconLightDuotone, CarrotIconRegular as CarrotIconRegularDuotone, CarrotIconThin as CarrotIconThinDuotone } from "../static/duotone/c.js";
import { CarrotIconLight as CarrotIconLightSharp, CarrotIconRegular as CarrotIconRegularSharp, CarrotIconSolid as CarrotIconSolidSharp, CarrotIconThin as CarrotIconThinSharp } from "../static/sharp/c.js";
import { CarrotIconLight as CarrotIconLightSharpDuotone, CarrotIconRegular as CarrotIconRegularSharpDuotone, CarrotIconSolid as CarrotIconSolidSharpDuotone, CarrotIconThin as CarrotIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarrotIconLightClassic,
    "regular": CarrotIconRegularClassic,
    "solid": CarrotIconSolidClassic,
    "thin": CarrotIconThinClassic,
  },
  "duotone": {
    "default": CarrotIconDefaultDuotone,
    "light": CarrotIconLightDuotone,
    "regular": CarrotIconRegularDuotone,
    "thin": CarrotIconThinDuotone,
  },
  "sharp": {
    "light": CarrotIconLightSharp,
    "regular": CarrotIconRegularSharp,
    "solid": CarrotIconSolidSharp,
    "thin": CarrotIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarrotIconLightSharpDuotone,
    "regular": CarrotIconRegularSharpDuotone,
    "solid": CarrotIconSolidSharpDuotone,
    "thin": CarrotIconThinSharpDuotone,
  },
};

export const CarrotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

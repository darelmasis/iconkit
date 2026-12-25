import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarMirrorsIconLight as CarMirrorsIconLightClassic, CarMirrorsIconRegular as CarMirrorsIconRegularClassic, CarMirrorsIconSolid as CarMirrorsIconSolidClassic, CarMirrorsIconThin as CarMirrorsIconThinClassic } from "../static/classic/c.js";
import { CarMirrorsIconDefault as CarMirrorsIconDefaultDuotone, CarMirrorsIconLight as CarMirrorsIconLightDuotone, CarMirrorsIconRegular as CarMirrorsIconRegularDuotone, CarMirrorsIconThin as CarMirrorsIconThinDuotone } from "../static/duotone/c.js";
import { CarMirrorsIconLight as CarMirrorsIconLightSharp, CarMirrorsIconRegular as CarMirrorsIconRegularSharp, CarMirrorsIconSolid as CarMirrorsIconSolidSharp, CarMirrorsIconThin as CarMirrorsIconThinSharp } from "../static/sharp/c.js";
import { CarMirrorsIconLight as CarMirrorsIconLightSharpDuotone, CarMirrorsIconRegular as CarMirrorsIconRegularSharpDuotone, CarMirrorsIconSolid as CarMirrorsIconSolidSharpDuotone, CarMirrorsIconThin as CarMirrorsIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarMirrorsIconLightClassic,
    "regular": CarMirrorsIconRegularClassic,
    "solid": CarMirrorsIconSolidClassic,
    "thin": CarMirrorsIconThinClassic,
  },
  "duotone": {
    "default": CarMirrorsIconDefaultDuotone,
    "light": CarMirrorsIconLightDuotone,
    "regular": CarMirrorsIconRegularDuotone,
    "thin": CarMirrorsIconThinDuotone,
  },
  "sharp": {
    "light": CarMirrorsIconLightSharp,
    "regular": CarMirrorsIconRegularSharp,
    "solid": CarMirrorsIconSolidSharp,
    "thin": CarMirrorsIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarMirrorsIconLightSharpDuotone,
    "regular": CarMirrorsIconRegularSharpDuotone,
    "solid": CarMirrorsIconSolidSharpDuotone,
    "thin": CarMirrorsIconThinSharpDuotone,
  },
};

export const CarMirrorsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

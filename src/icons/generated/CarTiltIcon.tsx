import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarTiltIconLight as CarTiltIconLightClassic, CarTiltIconRegular as CarTiltIconRegularClassic, CarTiltIconSolid as CarTiltIconSolidClassic, CarTiltIconThin as CarTiltIconThinClassic } from "../static/classic/c.js";
import { CarTiltIconDefault as CarTiltIconDefaultDuotone, CarTiltIconLight as CarTiltIconLightDuotone, CarTiltIconRegular as CarTiltIconRegularDuotone, CarTiltIconThin as CarTiltIconThinDuotone } from "../static/duotone/c.js";
import { CarTiltIconLight as CarTiltIconLightSharp, CarTiltIconRegular as CarTiltIconRegularSharp, CarTiltIconSolid as CarTiltIconSolidSharp, CarTiltIconThin as CarTiltIconThinSharp } from "../static/sharp/c.js";
import { CarTiltIconLight as CarTiltIconLightSharpDuotone, CarTiltIconRegular as CarTiltIconRegularSharpDuotone, CarTiltIconSolid as CarTiltIconSolidSharpDuotone, CarTiltIconThin as CarTiltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarTiltIconLightClassic,
    "regular": CarTiltIconRegularClassic,
    "solid": CarTiltIconSolidClassic,
    "thin": CarTiltIconThinClassic,
  },
  "duotone": {
    "default": CarTiltIconDefaultDuotone,
    "light": CarTiltIconLightDuotone,
    "regular": CarTiltIconRegularDuotone,
    "thin": CarTiltIconThinDuotone,
  },
  "sharp": {
    "light": CarTiltIconLightSharp,
    "regular": CarTiltIconRegularSharp,
    "solid": CarTiltIconSolidSharp,
    "thin": CarTiltIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarTiltIconLightSharpDuotone,
    "regular": CarTiltIconRegularSharpDuotone,
    "solid": CarTiltIconSolidSharpDuotone,
    "thin": CarTiltIconThinSharpDuotone,
  },
};

export const CarTiltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

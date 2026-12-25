import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarWashIconLight as CarWashIconLightClassic, CarWashIconRegular as CarWashIconRegularClassic, CarWashIconSolid as CarWashIconSolidClassic, CarWashIconThin as CarWashIconThinClassic } from "../static/classic/c.js";
import { CarWashIconDefault as CarWashIconDefaultDuotone, CarWashIconLight as CarWashIconLightDuotone, CarWashIconRegular as CarWashIconRegularDuotone, CarWashIconThin as CarWashIconThinDuotone } from "../static/duotone/c.js";
import { CarWashIconLight as CarWashIconLightSharp, CarWashIconRegular as CarWashIconRegularSharp, CarWashIconSolid as CarWashIconSolidSharp, CarWashIconThin as CarWashIconThinSharp } from "../static/sharp/c.js";
import { CarWashIconLight as CarWashIconLightSharpDuotone, CarWashIconRegular as CarWashIconRegularSharpDuotone, CarWashIconSolid as CarWashIconSolidSharpDuotone, CarWashIconThin as CarWashIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarWashIconLightClassic,
    "regular": CarWashIconRegularClassic,
    "solid": CarWashIconSolidClassic,
    "thin": CarWashIconThinClassic,
  },
  "duotone": {
    "default": CarWashIconDefaultDuotone,
    "light": CarWashIconLightDuotone,
    "regular": CarWashIconRegularDuotone,
    "thin": CarWashIconThinDuotone,
  },
  "sharp": {
    "light": CarWashIconLightSharp,
    "regular": CarWashIconRegularSharp,
    "solid": CarWashIconSolidSharp,
    "thin": CarWashIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarWashIconLightSharpDuotone,
    "regular": CarWashIconRegularSharpDuotone,
    "solid": CarWashIconSolidSharpDuotone,
    "thin": CarWashIconThinSharpDuotone,
  },
};

export const CarWashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

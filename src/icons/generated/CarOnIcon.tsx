import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarOnIconLight as CarOnIconLightClassic, CarOnIconRegular as CarOnIconRegularClassic, CarOnIconSolid as CarOnIconSolidClassic, CarOnIconThin as CarOnIconThinClassic } from "../static/classic/c.js";
import { CarOnIconDefault as CarOnIconDefaultDuotone, CarOnIconLight as CarOnIconLightDuotone, CarOnIconRegular as CarOnIconRegularDuotone, CarOnIconThin as CarOnIconThinDuotone } from "../static/duotone/c.js";
import { CarOnIconLight as CarOnIconLightSharp, CarOnIconRegular as CarOnIconRegularSharp, CarOnIconSolid as CarOnIconSolidSharp, CarOnIconThin as CarOnIconThinSharp } from "../static/sharp/c.js";
import { CarOnIconLight as CarOnIconLightSharpDuotone, CarOnIconRegular as CarOnIconRegularSharpDuotone, CarOnIconSolid as CarOnIconSolidSharpDuotone, CarOnIconThin as CarOnIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarOnIconLightClassic,
    "regular": CarOnIconRegularClassic,
    "solid": CarOnIconSolidClassic,
    "thin": CarOnIconThinClassic,
  },
  "duotone": {
    "default": CarOnIconDefaultDuotone,
    "light": CarOnIconLightDuotone,
    "regular": CarOnIconRegularDuotone,
    "thin": CarOnIconThinDuotone,
  },
  "sharp": {
    "light": CarOnIconLightSharp,
    "regular": CarOnIconRegularSharp,
    "solid": CarOnIconSolidSharp,
    "thin": CarOnIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarOnIconLightSharpDuotone,
    "regular": CarOnIconRegularSharpDuotone,
    "solid": CarOnIconSolidSharpDuotone,
    "thin": CarOnIconThinSharpDuotone,
  },
};

export const CarOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

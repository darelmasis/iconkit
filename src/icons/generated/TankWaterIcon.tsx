import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TankWaterIconLight as TankWaterIconLightClassic, TankWaterIconRegular as TankWaterIconRegularClassic, TankWaterIconSolid as TankWaterIconSolidClassic, TankWaterIconThin as TankWaterIconThinClassic } from "../static/classic/t.js";
import { TankWaterIconDefault as TankWaterIconDefaultDuotone, TankWaterIconLight as TankWaterIconLightDuotone, TankWaterIconRegular as TankWaterIconRegularDuotone, TankWaterIconThin as TankWaterIconThinDuotone } from "../static/duotone/t.js";
import { TankWaterIconLight as TankWaterIconLightSharp, TankWaterIconRegular as TankWaterIconRegularSharp, TankWaterIconSolid as TankWaterIconSolidSharp, TankWaterIconThin as TankWaterIconThinSharp } from "../static/sharp/t.js";
import { TankWaterIconLight as TankWaterIconLightSharpDuotone, TankWaterIconRegular as TankWaterIconRegularSharpDuotone, TankWaterIconSolid as TankWaterIconSolidSharpDuotone, TankWaterIconThin as TankWaterIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TankWaterIconLightClassic,
    "regular": TankWaterIconRegularClassic,
    "solid": TankWaterIconSolidClassic,
    "thin": TankWaterIconThinClassic,
  },
  "duotone": {
    "default": TankWaterIconDefaultDuotone,
    "light": TankWaterIconLightDuotone,
    "regular": TankWaterIconRegularDuotone,
    "thin": TankWaterIconThinDuotone,
  },
  "sharp": {
    "light": TankWaterIconLightSharp,
    "regular": TankWaterIconRegularSharp,
    "solid": TankWaterIconSolidSharp,
    "thin": TankWaterIconThinSharp,
  },
  "sharp-duotone": {
    "light": TankWaterIconLightSharpDuotone,
    "regular": TankWaterIconRegularSharpDuotone,
    "solid": TankWaterIconSolidSharpDuotone,
    "thin": TankWaterIconThinSharpDuotone,
  },
};

export const TankWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

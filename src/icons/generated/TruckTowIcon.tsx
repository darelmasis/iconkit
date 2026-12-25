import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckTowIconLight as TruckTowIconLightClassic, TruckTowIconRegular as TruckTowIconRegularClassic, TruckTowIconSolid as TruckTowIconSolidClassic, TruckTowIconThin as TruckTowIconThinClassic } from "../static/classic/t.js";
import { TruckTowIconDefault as TruckTowIconDefaultDuotone, TruckTowIconLight as TruckTowIconLightDuotone, TruckTowIconRegular as TruckTowIconRegularDuotone, TruckTowIconThin as TruckTowIconThinDuotone } from "../static/duotone/t.js";
import { TruckTowIconLight as TruckTowIconLightSharp, TruckTowIconRegular as TruckTowIconRegularSharp, TruckTowIconSolid as TruckTowIconSolidSharp, TruckTowIconThin as TruckTowIconThinSharp } from "../static/sharp/t.js";
import { TruckTowIconLight as TruckTowIconLightSharpDuotone, TruckTowIconRegular as TruckTowIconRegularSharpDuotone, TruckTowIconSolid as TruckTowIconSolidSharpDuotone, TruckTowIconThin as TruckTowIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckTowIconLightClassic,
    "regular": TruckTowIconRegularClassic,
    "solid": TruckTowIconSolidClassic,
    "thin": TruckTowIconThinClassic,
  },
  "duotone": {
    "default": TruckTowIconDefaultDuotone,
    "light": TruckTowIconLightDuotone,
    "regular": TruckTowIconRegularDuotone,
    "thin": TruckTowIconThinDuotone,
  },
  "sharp": {
    "light": TruckTowIconLightSharp,
    "regular": TruckTowIconRegularSharp,
    "solid": TruckTowIconSolidSharp,
    "thin": TruckTowIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckTowIconLightSharpDuotone,
    "regular": TruckTowIconRegularSharpDuotone,
    "solid": TruckTowIconSolidSharpDuotone,
    "thin": TruckTowIconThinSharpDuotone,
  },
};

export const TruckTowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

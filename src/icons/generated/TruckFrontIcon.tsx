import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckFrontIconLight as TruckFrontIconLightClassic, TruckFrontIconRegular as TruckFrontIconRegularClassic, TruckFrontIconSolid as TruckFrontIconSolidClassic, TruckFrontIconThin as TruckFrontIconThinClassic } from "../static/classic/t.js";
import { TruckFrontIconDefault as TruckFrontIconDefaultDuotone, TruckFrontIconLight as TruckFrontIconLightDuotone, TruckFrontIconRegular as TruckFrontIconRegularDuotone, TruckFrontIconThin as TruckFrontIconThinDuotone } from "../static/duotone/t.js";
import { TruckFrontIconLight as TruckFrontIconLightSharp, TruckFrontIconRegular as TruckFrontIconRegularSharp, TruckFrontIconSolid as TruckFrontIconSolidSharp, TruckFrontIconThin as TruckFrontIconThinSharp } from "../static/sharp/t.js";
import { TruckFrontIconLight as TruckFrontIconLightSharpDuotone, TruckFrontIconRegular as TruckFrontIconRegularSharpDuotone, TruckFrontIconSolid as TruckFrontIconSolidSharpDuotone, TruckFrontIconThin as TruckFrontIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckFrontIconLightClassic,
    "regular": TruckFrontIconRegularClassic,
    "solid": TruckFrontIconSolidClassic,
    "thin": TruckFrontIconThinClassic,
  },
  "duotone": {
    "default": TruckFrontIconDefaultDuotone,
    "light": TruckFrontIconLightDuotone,
    "regular": TruckFrontIconRegularDuotone,
    "thin": TruckFrontIconThinDuotone,
  },
  "sharp": {
    "light": TruckFrontIconLightSharp,
    "regular": TruckFrontIconRegularSharp,
    "solid": TruckFrontIconSolidSharp,
    "thin": TruckFrontIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckFrontIconLightSharpDuotone,
    "regular": TruckFrontIconRegularSharpDuotone,
    "solid": TruckFrontIconSolidSharpDuotone,
    "thin": TruckFrontIconThinSharpDuotone,
  },
};

export const TruckFrontIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

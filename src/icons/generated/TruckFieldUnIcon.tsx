import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckFieldUnIconLight as TruckFieldUnIconLightClassic, TruckFieldUnIconRegular as TruckFieldUnIconRegularClassic, TruckFieldUnIconSolid as TruckFieldUnIconSolidClassic, TruckFieldUnIconThin as TruckFieldUnIconThinClassic } from "../static/classic/t.js";
import { TruckFieldUnIconDefault as TruckFieldUnIconDefaultDuotone, TruckFieldUnIconLight as TruckFieldUnIconLightDuotone, TruckFieldUnIconRegular as TruckFieldUnIconRegularDuotone, TruckFieldUnIconThin as TruckFieldUnIconThinDuotone } from "../static/duotone/t.js";
import { TruckFieldUnIconLight as TruckFieldUnIconLightSharp, TruckFieldUnIconRegular as TruckFieldUnIconRegularSharp, TruckFieldUnIconSolid as TruckFieldUnIconSolidSharp, TruckFieldUnIconThin as TruckFieldUnIconThinSharp } from "../static/sharp/t.js";
import { TruckFieldUnIconLight as TruckFieldUnIconLightSharpDuotone, TruckFieldUnIconRegular as TruckFieldUnIconRegularSharpDuotone, TruckFieldUnIconSolid as TruckFieldUnIconSolidSharpDuotone, TruckFieldUnIconThin as TruckFieldUnIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckFieldUnIconLightClassic,
    "regular": TruckFieldUnIconRegularClassic,
    "solid": TruckFieldUnIconSolidClassic,
    "thin": TruckFieldUnIconThinClassic,
  },
  "duotone": {
    "default": TruckFieldUnIconDefaultDuotone,
    "light": TruckFieldUnIconLightDuotone,
    "regular": TruckFieldUnIconRegularDuotone,
    "thin": TruckFieldUnIconThinDuotone,
  },
  "sharp": {
    "light": TruckFieldUnIconLightSharp,
    "regular": TruckFieldUnIconRegularSharp,
    "solid": TruckFieldUnIconSolidSharp,
    "thin": TruckFieldUnIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckFieldUnIconLightSharpDuotone,
    "regular": TruckFieldUnIconRegularSharpDuotone,
    "solid": TruckFieldUnIconSolidSharpDuotone,
    "thin": TruckFieldUnIconThinSharpDuotone,
  },
};

export const TruckFieldUnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

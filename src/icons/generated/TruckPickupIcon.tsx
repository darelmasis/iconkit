import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckPickupIconLight as TruckPickupIconLightClassic, TruckPickupIconRegular as TruckPickupIconRegularClassic, TruckPickupIconSolid as TruckPickupIconSolidClassic, TruckPickupIconThin as TruckPickupIconThinClassic } from "../static/classic/t.js";
import { TruckPickupIconDefault as TruckPickupIconDefaultDuotone, TruckPickupIconLight as TruckPickupIconLightDuotone, TruckPickupIconRegular as TruckPickupIconRegularDuotone, TruckPickupIconThin as TruckPickupIconThinDuotone } from "../static/duotone/t.js";
import { TruckPickupIconLight as TruckPickupIconLightSharp, TruckPickupIconRegular as TruckPickupIconRegularSharp, TruckPickupIconSolid as TruckPickupIconSolidSharp, TruckPickupIconThin as TruckPickupIconThinSharp } from "../static/sharp/t.js";
import { TruckPickupIconLight as TruckPickupIconLightSharpDuotone, TruckPickupIconRegular as TruckPickupIconRegularSharpDuotone, TruckPickupIconSolid as TruckPickupIconSolidSharpDuotone, TruckPickupIconThin as TruckPickupIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckPickupIconLightClassic,
    "regular": TruckPickupIconRegularClassic,
    "solid": TruckPickupIconSolidClassic,
    "thin": TruckPickupIconThinClassic,
  },
  "duotone": {
    "default": TruckPickupIconDefaultDuotone,
    "light": TruckPickupIconLightDuotone,
    "regular": TruckPickupIconRegularDuotone,
    "thin": TruckPickupIconThinDuotone,
  },
  "sharp": {
    "light": TruckPickupIconLightSharp,
    "regular": TruckPickupIconRegularSharp,
    "solid": TruckPickupIconSolidSharp,
    "thin": TruckPickupIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckPickupIconLightSharpDuotone,
    "regular": TruckPickupIconRegularSharpDuotone,
    "solid": TruckPickupIconSolidSharpDuotone,
    "thin": TruckPickupIconThinSharpDuotone,
  },
};

export const TruckPickupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

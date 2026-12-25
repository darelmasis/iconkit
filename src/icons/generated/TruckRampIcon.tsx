import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckRampIconLight as TruckRampIconLightClassic, TruckRampIconRegular as TruckRampIconRegularClassic, TruckRampIconSolid as TruckRampIconSolidClassic, TruckRampIconThin as TruckRampIconThinClassic } from "../static/classic/t.js";
import { TruckRampIconDefault as TruckRampIconDefaultDuotone, TruckRampIconLight as TruckRampIconLightDuotone, TruckRampIconRegular as TruckRampIconRegularDuotone, TruckRampIconThin as TruckRampIconThinDuotone } from "../static/duotone/t.js";
import { TruckRampIconLight as TruckRampIconLightSharp, TruckRampIconRegular as TruckRampIconRegularSharp, TruckRampIconSolid as TruckRampIconSolidSharp, TruckRampIconThin as TruckRampIconThinSharp } from "../static/sharp/t.js";
import { TruckRampIconLight as TruckRampIconLightSharpDuotone, TruckRampIconRegular as TruckRampIconRegularSharpDuotone, TruckRampIconSolid as TruckRampIconSolidSharpDuotone, TruckRampIconThin as TruckRampIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckRampIconLightClassic,
    "regular": TruckRampIconRegularClassic,
    "solid": TruckRampIconSolidClassic,
    "thin": TruckRampIconThinClassic,
  },
  "duotone": {
    "default": TruckRampIconDefaultDuotone,
    "light": TruckRampIconLightDuotone,
    "regular": TruckRampIconRegularDuotone,
    "thin": TruckRampIconThinDuotone,
  },
  "sharp": {
    "light": TruckRampIconLightSharp,
    "regular": TruckRampIconRegularSharp,
    "solid": TruckRampIconSolidSharp,
    "thin": TruckRampIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckRampIconLightSharpDuotone,
    "regular": TruckRampIconRegularSharpDuotone,
    "solid": TruckRampIconSolidSharpDuotone,
    "thin": TruckRampIconThinSharpDuotone,
  },
};

export const TruckRampIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

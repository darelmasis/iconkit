import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TruckDropletIconLight as TruckDropletIconLightClassic, TruckDropletIconRegular as TruckDropletIconRegularClassic, TruckDropletIconSolid as TruckDropletIconSolidClassic, TruckDropletIconThin as TruckDropletIconThinClassic } from "../static/classic/t.js";
import { TruckDropletIconDefault as TruckDropletIconDefaultDuotone, TruckDropletIconLight as TruckDropletIconLightDuotone, TruckDropletIconRegular as TruckDropletIconRegularDuotone, TruckDropletIconThin as TruckDropletIconThinDuotone } from "../static/duotone/t.js";
import { TruckDropletIconLight as TruckDropletIconLightSharp, TruckDropletIconRegular as TruckDropletIconRegularSharp, TruckDropletIconSolid as TruckDropletIconSolidSharp, TruckDropletIconThin as TruckDropletIconThinSharp } from "../static/sharp/t.js";
import { TruckDropletIconLight as TruckDropletIconLightSharpDuotone, TruckDropletIconRegular as TruckDropletIconRegularSharpDuotone, TruckDropletIconSolid as TruckDropletIconSolidSharpDuotone, TruckDropletIconThin as TruckDropletIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TruckDropletIconLightClassic,
    "regular": TruckDropletIconRegularClassic,
    "solid": TruckDropletIconSolidClassic,
    "thin": TruckDropletIconThinClassic,
  },
  "duotone": {
    "default": TruckDropletIconDefaultDuotone,
    "light": TruckDropletIconLightDuotone,
    "regular": TruckDropletIconRegularDuotone,
    "thin": TruckDropletIconThinDuotone,
  },
  "sharp": {
    "light": TruckDropletIconLightSharp,
    "regular": TruckDropletIconRegularSharp,
    "solid": TruckDropletIconSolidSharp,
    "thin": TruckDropletIconThinSharp,
  },
  "sharp-duotone": {
    "light": TruckDropletIconLightSharpDuotone,
    "regular": TruckDropletIconRegularSharpDuotone,
    "solid": TruckDropletIconSolidSharpDuotone,
    "thin": TruckDropletIconThinSharpDuotone,
  },
};

export const TruckDropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

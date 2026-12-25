import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CarTunnelIconLight as CarTunnelIconLightClassic, CarTunnelIconRegular as CarTunnelIconRegularClassic, CarTunnelIconSolid as CarTunnelIconSolidClassic, CarTunnelIconThin as CarTunnelIconThinClassic } from "../static/classic/c.js";
import { CarTunnelIconDefault as CarTunnelIconDefaultDuotone, CarTunnelIconLight as CarTunnelIconLightDuotone, CarTunnelIconRegular as CarTunnelIconRegularDuotone, CarTunnelIconThin as CarTunnelIconThinDuotone } from "../static/duotone/c.js";
import { CarTunnelIconLight as CarTunnelIconLightSharp, CarTunnelIconRegular as CarTunnelIconRegularSharp, CarTunnelIconSolid as CarTunnelIconSolidSharp, CarTunnelIconThin as CarTunnelIconThinSharp } from "../static/sharp/c.js";
import { CarTunnelIconLight as CarTunnelIconLightSharpDuotone, CarTunnelIconRegular as CarTunnelIconRegularSharpDuotone, CarTunnelIconSolid as CarTunnelIconSolidSharpDuotone, CarTunnelIconThin as CarTunnelIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CarTunnelIconLightClassic,
    "regular": CarTunnelIconRegularClassic,
    "solid": CarTunnelIconSolidClassic,
    "thin": CarTunnelIconThinClassic,
  },
  "duotone": {
    "default": CarTunnelIconDefaultDuotone,
    "light": CarTunnelIconLightDuotone,
    "regular": CarTunnelIconRegularDuotone,
    "thin": CarTunnelIconThinDuotone,
  },
  "sharp": {
    "light": CarTunnelIconLightSharp,
    "regular": CarTunnelIconRegularSharp,
    "solid": CarTunnelIconSolidSharp,
    "thin": CarTunnelIconThinSharp,
  },
  "sharp-duotone": {
    "light": CarTunnelIconLightSharpDuotone,
    "regular": CarTunnelIconRegularSharpDuotone,
    "solid": CarTunnelIconSolidSharpDuotone,
    "thin": CarTunnelIconThinSharpDuotone,
  },
};

export const CarTunnelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

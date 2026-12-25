import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ParkingIconLight as ParkingIconLightClassic, ParkingIconRegular as ParkingIconRegularClassic, ParkingIconSolid as ParkingIconSolidClassic, ParkingIconThin as ParkingIconThinClassic } from "../static/classic/p.js";
import { ParkingIconDefault as ParkingIconDefaultDuotone, ParkingIconLight as ParkingIconLightDuotone, ParkingIconRegular as ParkingIconRegularDuotone, ParkingIconThin as ParkingIconThinDuotone } from "../static/duotone/p.js";
import { ParkingIconLight as ParkingIconLightSharp, ParkingIconRegular as ParkingIconRegularSharp, ParkingIconSolid as ParkingIconSolidSharp, ParkingIconThin as ParkingIconThinSharp } from "../static/sharp/p.js";
import { ParkingIconLight as ParkingIconLightSharpDuotone, ParkingIconRegular as ParkingIconRegularSharpDuotone, ParkingIconSolid as ParkingIconSolidSharpDuotone, ParkingIconThin as ParkingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ParkingIconLightClassic,
    "regular": ParkingIconRegularClassic,
    "solid": ParkingIconSolidClassic,
    "thin": ParkingIconThinClassic,
  },
  "duotone": {
    "default": ParkingIconDefaultDuotone,
    "light": ParkingIconLightDuotone,
    "regular": ParkingIconRegularDuotone,
    "thin": ParkingIconThinDuotone,
  },
  "sharp": {
    "light": ParkingIconLightSharp,
    "regular": ParkingIconRegularSharp,
    "solid": ParkingIconSolidSharp,
    "thin": ParkingIconThinSharp,
  },
  "sharp-duotone": {
    "light": ParkingIconLightSharpDuotone,
    "regular": ParkingIconRegularSharpDuotone,
    "solid": ParkingIconSolidSharpDuotone,
    "thin": ParkingIconThinSharpDuotone,
  },
};

export const ParkingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

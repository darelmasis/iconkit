import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ParkingSlashIconLight as ParkingSlashIconLightClassic, ParkingSlashIconRegular as ParkingSlashIconRegularClassic, ParkingSlashIconSolid as ParkingSlashIconSolidClassic, ParkingSlashIconThin as ParkingSlashIconThinClassic } from "../static/classic/p.js";
import { ParkingSlashIconDefault as ParkingSlashIconDefaultDuotone, ParkingSlashIconLight as ParkingSlashIconLightDuotone, ParkingSlashIconRegular as ParkingSlashIconRegularDuotone, ParkingSlashIconThin as ParkingSlashIconThinDuotone } from "../static/duotone/p.js";
import { ParkingSlashIconLight as ParkingSlashIconLightSharp, ParkingSlashIconRegular as ParkingSlashIconRegularSharp, ParkingSlashIconSolid as ParkingSlashIconSolidSharp, ParkingSlashIconThin as ParkingSlashIconThinSharp } from "../static/sharp/p.js";
import { ParkingSlashIconLight as ParkingSlashIconLightSharpDuotone, ParkingSlashIconRegular as ParkingSlashIconRegularSharpDuotone, ParkingSlashIconSolid as ParkingSlashIconSolidSharpDuotone, ParkingSlashIconThin as ParkingSlashIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ParkingSlashIconLightClassic,
    "regular": ParkingSlashIconRegularClassic,
    "solid": ParkingSlashIconSolidClassic,
    "thin": ParkingSlashIconThinClassic,
  },
  "duotone": {
    "default": ParkingSlashIconDefaultDuotone,
    "light": ParkingSlashIconLightDuotone,
    "regular": ParkingSlashIconRegularDuotone,
    "thin": ParkingSlashIconThinDuotone,
  },
  "sharp": {
    "light": ParkingSlashIconLightSharp,
    "regular": ParkingSlashIconRegularSharp,
    "solid": ParkingSlashIconSolidSharp,
    "thin": ParkingSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": ParkingSlashIconLightSharpDuotone,
    "regular": ParkingSlashIconRegularSharpDuotone,
    "solid": ParkingSlashIconSolidSharpDuotone,
    "thin": ParkingSlashIconThinSharpDuotone,
  },
};

export const ParkingSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

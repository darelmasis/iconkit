import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BanParkingIconLight as BanParkingIconLightClassic, BanParkingIconRegular as BanParkingIconRegularClassic, BanParkingIconSolid as BanParkingIconSolidClassic, BanParkingIconThin as BanParkingIconThinClassic } from "../static/classic/b.js";
import { BanParkingIconDefault as BanParkingIconDefaultDuotone, BanParkingIconLight as BanParkingIconLightDuotone, BanParkingIconRegular as BanParkingIconRegularDuotone, BanParkingIconThin as BanParkingIconThinDuotone } from "../static/duotone/b.js";
import { BanParkingIconLight as BanParkingIconLightSharp, BanParkingIconRegular as BanParkingIconRegularSharp, BanParkingIconSolid as BanParkingIconSolidSharp, BanParkingIconThin as BanParkingIconThinSharp } from "../static/sharp/b.js";
import { BanParkingIconLight as BanParkingIconLightSharpDuotone, BanParkingIconRegular as BanParkingIconRegularSharpDuotone, BanParkingIconSolid as BanParkingIconSolidSharpDuotone, BanParkingIconThin as BanParkingIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BanParkingIconLightClassic,
    "regular": BanParkingIconRegularClassic,
    "solid": BanParkingIconSolidClassic,
    "thin": BanParkingIconThinClassic,
  },
  "duotone": {
    "default": BanParkingIconDefaultDuotone,
    "light": BanParkingIconLightDuotone,
    "regular": BanParkingIconRegularDuotone,
    "thin": BanParkingIconThinDuotone,
  },
  "sharp": {
    "light": BanParkingIconLightSharp,
    "regular": BanParkingIconRegularSharp,
    "solid": BanParkingIconSolidSharp,
    "thin": BanParkingIconThinSharp,
  },
  "sharp-duotone": {
    "light": BanParkingIconLightSharpDuotone,
    "regular": BanParkingIconRegularSharpDuotone,
    "solid": BanParkingIconSolidSharpDuotone,
    "thin": BanParkingIconThinSharpDuotone,
  },
};

export const BanParkingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

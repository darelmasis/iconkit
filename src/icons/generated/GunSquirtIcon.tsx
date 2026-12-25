import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GunSquirtIconLight as GunSquirtIconLightClassic, GunSquirtIconRegular as GunSquirtIconRegularClassic, GunSquirtIconSolid as GunSquirtIconSolidClassic, GunSquirtIconThin as GunSquirtIconThinClassic } from "../static/classic/g.js";
import { GunSquirtIconDefault as GunSquirtIconDefaultDuotone, GunSquirtIconLight as GunSquirtIconLightDuotone, GunSquirtIconRegular as GunSquirtIconRegularDuotone, GunSquirtIconThin as GunSquirtIconThinDuotone } from "../static/duotone/g.js";
import { GunSquirtIconLight as GunSquirtIconLightSharp, GunSquirtIconRegular as GunSquirtIconRegularSharp, GunSquirtIconSolid as GunSquirtIconSolidSharp, GunSquirtIconThin as GunSquirtIconThinSharp } from "../static/sharp/g.js";
import { GunSquirtIconLight as GunSquirtIconLightSharpDuotone, GunSquirtIconRegular as GunSquirtIconRegularSharpDuotone, GunSquirtIconSolid as GunSquirtIconSolidSharpDuotone, GunSquirtIconThin as GunSquirtIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GunSquirtIconLightClassic,
    "regular": GunSquirtIconRegularClassic,
    "solid": GunSquirtIconSolidClassic,
    "thin": GunSquirtIconThinClassic,
  },
  "duotone": {
    "default": GunSquirtIconDefaultDuotone,
    "light": GunSquirtIconLightDuotone,
    "regular": GunSquirtIconRegularDuotone,
    "thin": GunSquirtIconThinDuotone,
  },
  "sharp": {
    "light": GunSquirtIconLightSharp,
    "regular": GunSquirtIconRegularSharp,
    "solid": GunSquirtIconSolidSharp,
    "thin": GunSquirtIconThinSharp,
  },
  "sharp-duotone": {
    "light": GunSquirtIconLightSharpDuotone,
    "regular": GunSquirtIconRegularSharpDuotone,
    "solid": GunSquirtIconSolidSharpDuotone,
    "thin": GunSquirtIconThinSharpDuotone,
  },
};

export const GunSquirtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

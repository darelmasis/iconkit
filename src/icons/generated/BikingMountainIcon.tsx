import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BikingMountainIconLight as BikingMountainIconLightClassic, BikingMountainIconRegular as BikingMountainIconRegularClassic, BikingMountainIconSolid as BikingMountainIconSolidClassic, BikingMountainIconThin as BikingMountainIconThinClassic } from "../static/classic/b.js";
import { BikingMountainIconDefault as BikingMountainIconDefaultDuotone, BikingMountainIconLight as BikingMountainIconLightDuotone, BikingMountainIconRegular as BikingMountainIconRegularDuotone, BikingMountainIconThin as BikingMountainIconThinDuotone } from "../static/duotone/b.js";
import { BikingMountainIconLight as BikingMountainIconLightSharp, BikingMountainIconRegular as BikingMountainIconRegularSharp, BikingMountainIconSolid as BikingMountainIconSolidSharp, BikingMountainIconThin as BikingMountainIconThinSharp } from "../static/sharp/b.js";
import { BikingMountainIconLight as BikingMountainIconLightSharpDuotone, BikingMountainIconRegular as BikingMountainIconRegularSharpDuotone, BikingMountainIconSolid as BikingMountainIconSolidSharpDuotone, BikingMountainIconThin as BikingMountainIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BikingMountainIconLightClassic,
    "regular": BikingMountainIconRegularClassic,
    "solid": BikingMountainIconSolidClassic,
    "thin": BikingMountainIconThinClassic,
  },
  "duotone": {
    "default": BikingMountainIconDefaultDuotone,
    "light": BikingMountainIconLightDuotone,
    "regular": BikingMountainIconRegularDuotone,
    "thin": BikingMountainIconThinDuotone,
  },
  "sharp": {
    "light": BikingMountainIconLightSharp,
    "regular": BikingMountainIconRegularSharp,
    "solid": BikingMountainIconSolidSharp,
    "thin": BikingMountainIconThinSharp,
  },
  "sharp-duotone": {
    "light": BikingMountainIconLightSharpDuotone,
    "regular": BikingMountainIconRegularSharpDuotone,
    "solid": BikingMountainIconSolidSharpDuotone,
    "thin": BikingMountainIconThinSharpDuotone,
  },
};

export const BikingMountainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

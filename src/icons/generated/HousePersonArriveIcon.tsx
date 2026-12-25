import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HousePersonArriveIconLight as HousePersonArriveIconLightClassic, HousePersonArriveIconRegular as HousePersonArriveIconRegularClassic, HousePersonArriveIconSolid as HousePersonArriveIconSolidClassic, HousePersonArriveIconThin as HousePersonArriveIconThinClassic } from "../static/classic/h.js";
import { HousePersonArriveIconDefault as HousePersonArriveIconDefaultDuotone, HousePersonArriveIconLight as HousePersonArriveIconLightDuotone, HousePersonArriveIconRegular as HousePersonArriveIconRegularDuotone, HousePersonArriveIconThin as HousePersonArriveIconThinDuotone } from "../static/duotone/h.js";
import { HousePersonArriveIconLight as HousePersonArriveIconLightSharp, HousePersonArriveIconRegular as HousePersonArriveIconRegularSharp, HousePersonArriveIconSolid as HousePersonArriveIconSolidSharp, HousePersonArriveIconThin as HousePersonArriveIconThinSharp } from "../static/sharp/h.js";
import { HousePersonArriveIconLight as HousePersonArriveIconLightSharpDuotone, HousePersonArriveIconRegular as HousePersonArriveIconRegularSharpDuotone, HousePersonArriveIconSolid as HousePersonArriveIconSolidSharpDuotone, HousePersonArriveIconThin as HousePersonArriveIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HousePersonArriveIconLightClassic,
    "regular": HousePersonArriveIconRegularClassic,
    "solid": HousePersonArriveIconSolidClassic,
    "thin": HousePersonArriveIconThinClassic,
  },
  "duotone": {
    "default": HousePersonArriveIconDefaultDuotone,
    "light": HousePersonArriveIconLightDuotone,
    "regular": HousePersonArriveIconRegularDuotone,
    "thin": HousePersonArriveIconThinDuotone,
  },
  "sharp": {
    "light": HousePersonArriveIconLightSharp,
    "regular": HousePersonArriveIconRegularSharp,
    "solid": HousePersonArriveIconSolidSharp,
    "thin": HousePersonArriveIconThinSharp,
  },
  "sharp-duotone": {
    "light": HousePersonArriveIconLightSharpDuotone,
    "regular": HousePersonArriveIconRegularSharpDuotone,
    "solid": HousePersonArriveIconSolidSharpDuotone,
    "thin": HousePersonArriveIconThinSharpDuotone,
  },
};

export const HousePersonArriveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

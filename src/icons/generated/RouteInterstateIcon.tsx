import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RouteInterstateIconLight as RouteInterstateIconLightClassic, RouteInterstateIconRegular as RouteInterstateIconRegularClassic, RouteInterstateIconSolid as RouteInterstateIconSolidClassic, RouteInterstateIconThin as RouteInterstateIconThinClassic } from "../static/classic/r.js";
import { RouteInterstateIconDefault as RouteInterstateIconDefaultDuotone, RouteInterstateIconLight as RouteInterstateIconLightDuotone, RouteInterstateIconRegular as RouteInterstateIconRegularDuotone, RouteInterstateIconThin as RouteInterstateIconThinDuotone } from "../static/duotone/r.js";
import { RouteInterstateIconLight as RouteInterstateIconLightSharp, RouteInterstateIconRegular as RouteInterstateIconRegularSharp, RouteInterstateIconSolid as RouteInterstateIconSolidSharp, RouteInterstateIconThin as RouteInterstateIconThinSharp } from "../static/sharp/r.js";
import { RouteInterstateIconLight as RouteInterstateIconLightSharpDuotone, RouteInterstateIconRegular as RouteInterstateIconRegularSharpDuotone, RouteInterstateIconSolid as RouteInterstateIconSolidSharpDuotone, RouteInterstateIconThin as RouteInterstateIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RouteInterstateIconLightClassic,
    "regular": RouteInterstateIconRegularClassic,
    "solid": RouteInterstateIconSolidClassic,
    "thin": RouteInterstateIconThinClassic,
  },
  "duotone": {
    "default": RouteInterstateIconDefaultDuotone,
    "light": RouteInterstateIconLightDuotone,
    "regular": RouteInterstateIconRegularDuotone,
    "thin": RouteInterstateIconThinDuotone,
  },
  "sharp": {
    "light": RouteInterstateIconLightSharp,
    "regular": RouteInterstateIconRegularSharp,
    "solid": RouteInterstateIconSolidSharp,
    "thin": RouteInterstateIconThinSharp,
  },
  "sharp-duotone": {
    "light": RouteInterstateIconLightSharpDuotone,
    "regular": RouteInterstateIconRegularSharpDuotone,
    "solid": RouteInterstateIconSolidSharpDuotone,
    "thin": RouteInterstateIconThinSharpDuotone,
  },
};

export const RouteInterstateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

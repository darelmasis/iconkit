import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RouteIconLight as RouteIconLightClassic, RouteIconRegular as RouteIconRegularClassic, RouteIconSolid as RouteIconSolidClassic, RouteIconThin as RouteIconThinClassic } from "../static/classic/r.js";
import { RouteIconDefault as RouteIconDefaultDuotone, RouteIconLight as RouteIconLightDuotone, RouteIconRegular as RouteIconRegularDuotone, RouteIconThin as RouteIconThinDuotone } from "../static/duotone/r.js";
import { RouteIconLight as RouteIconLightSharp, RouteIconRegular as RouteIconRegularSharp, RouteIconSolid as RouteIconSolidSharp, RouteIconThin as RouteIconThinSharp } from "../static/sharp/r.js";
import { RouteIconLight as RouteIconLightSharpDuotone, RouteIconRegular as RouteIconRegularSharpDuotone, RouteIconSolid as RouteIconSolidSharpDuotone, RouteIconThin as RouteIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RouteIconLightClassic,
    "regular": RouteIconRegularClassic,
    "solid": RouteIconSolidClassic,
    "thin": RouteIconThinClassic,
  },
  "duotone": {
    "default": RouteIconDefaultDuotone,
    "light": RouteIconLightDuotone,
    "regular": RouteIconRegularDuotone,
    "thin": RouteIconThinDuotone,
  },
  "sharp": {
    "light": RouteIconLightSharp,
    "regular": RouteIconRegularSharp,
    "solid": RouteIconSolidSharp,
    "thin": RouteIconThinSharp,
  },
  "sharp-duotone": {
    "light": RouteIconLightSharpDuotone,
    "regular": RouteIconRegularSharpDuotone,
    "solid": RouteIconSolidSharpDuotone,
    "thin": RouteIconThinSharpDuotone,
  },
};

export const RouteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

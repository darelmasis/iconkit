import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RouteHighwayIconLight as RouteHighwayIconLightClassic, RouteHighwayIconRegular as RouteHighwayIconRegularClassic, RouteHighwayIconSolid as RouteHighwayIconSolidClassic, RouteHighwayIconThin as RouteHighwayIconThinClassic } from "../static/classic/r.js";
import { RouteHighwayIconDefault as RouteHighwayIconDefaultDuotone, RouteHighwayIconLight as RouteHighwayIconLightDuotone, RouteHighwayIconRegular as RouteHighwayIconRegularDuotone, RouteHighwayIconThin as RouteHighwayIconThinDuotone } from "../static/duotone/r.js";
import { RouteHighwayIconLight as RouteHighwayIconLightSharp, RouteHighwayIconRegular as RouteHighwayIconRegularSharp, RouteHighwayIconSolid as RouteHighwayIconSolidSharp, RouteHighwayIconThin as RouteHighwayIconThinSharp } from "../static/sharp/r.js";
import { RouteHighwayIconLight as RouteHighwayIconLightSharpDuotone, RouteHighwayIconRegular as RouteHighwayIconRegularSharpDuotone, RouteHighwayIconSolid as RouteHighwayIconSolidSharpDuotone, RouteHighwayIconThin as RouteHighwayIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RouteHighwayIconLightClassic,
    "regular": RouteHighwayIconRegularClassic,
    "solid": RouteHighwayIconSolidClassic,
    "thin": RouteHighwayIconThinClassic,
  },
  "duotone": {
    "default": RouteHighwayIconDefaultDuotone,
    "light": RouteHighwayIconLightDuotone,
    "regular": RouteHighwayIconRegularDuotone,
    "thin": RouteHighwayIconThinDuotone,
  },
  "sharp": {
    "light": RouteHighwayIconLightSharp,
    "regular": RouteHighwayIconRegularSharp,
    "solid": RouteHighwayIconSolidSharp,
    "thin": RouteHighwayIconThinSharp,
  },
  "sharp-duotone": {
    "light": RouteHighwayIconLightSharpDuotone,
    "regular": RouteHighwayIconRegularSharpDuotone,
    "solid": RouteHighwayIconSolidSharpDuotone,
    "thin": RouteHighwayIconThinSharpDuotone,
  },
};

export const RouteHighwayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

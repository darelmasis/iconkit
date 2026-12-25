import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartLineDownIconLight as ChartLineDownIconLightClassic, ChartLineDownIconRegular as ChartLineDownIconRegularClassic, ChartLineDownIconSolid as ChartLineDownIconSolidClassic, ChartLineDownIconThin as ChartLineDownIconThinClassic } from "../static/classic/c.js";
import { ChartLineDownIconDefault as ChartLineDownIconDefaultDuotone, ChartLineDownIconLight as ChartLineDownIconLightDuotone, ChartLineDownIconRegular as ChartLineDownIconRegularDuotone, ChartLineDownIconThin as ChartLineDownIconThinDuotone } from "../static/duotone/c.js";
import { ChartLineDownIconLight as ChartLineDownIconLightSharp, ChartLineDownIconRegular as ChartLineDownIconRegularSharp, ChartLineDownIconSolid as ChartLineDownIconSolidSharp, ChartLineDownIconThin as ChartLineDownIconThinSharp } from "../static/sharp/c.js";
import { ChartLineDownIconLight as ChartLineDownIconLightSharpDuotone, ChartLineDownIconRegular as ChartLineDownIconRegularSharpDuotone, ChartLineDownIconSolid as ChartLineDownIconSolidSharpDuotone, ChartLineDownIconThin as ChartLineDownIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartLineDownIconLightClassic,
    "regular": ChartLineDownIconRegularClassic,
    "solid": ChartLineDownIconSolidClassic,
    "thin": ChartLineDownIconThinClassic,
  },
  "duotone": {
    "default": ChartLineDownIconDefaultDuotone,
    "light": ChartLineDownIconLightDuotone,
    "regular": ChartLineDownIconRegularDuotone,
    "thin": ChartLineDownIconThinDuotone,
  },
  "sharp": {
    "light": ChartLineDownIconLightSharp,
    "regular": ChartLineDownIconRegularSharp,
    "solid": ChartLineDownIconSolidSharp,
    "thin": ChartLineDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartLineDownIconLightSharpDuotone,
    "regular": ChartLineDownIconRegularSharpDuotone,
    "solid": ChartLineDownIconSolidSharpDuotone,
    "thin": ChartLineDownIconThinSharpDuotone,
  },
};

export const ChartLineDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

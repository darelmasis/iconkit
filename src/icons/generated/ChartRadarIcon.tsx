import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartRadarIconLight as ChartRadarIconLightClassic, ChartRadarIconRegular as ChartRadarIconRegularClassic, ChartRadarIconSolid as ChartRadarIconSolidClassic, ChartRadarIconThin as ChartRadarIconThinClassic } from "../static/classic/c.js";
import { ChartRadarIconDefault as ChartRadarIconDefaultDuotone, ChartRadarIconLight as ChartRadarIconLightDuotone, ChartRadarIconRegular as ChartRadarIconRegularDuotone, ChartRadarIconThin as ChartRadarIconThinDuotone } from "../static/duotone/c.js";
import { ChartRadarIconLight as ChartRadarIconLightSharp, ChartRadarIconRegular as ChartRadarIconRegularSharp, ChartRadarIconSolid as ChartRadarIconSolidSharp, ChartRadarIconThin as ChartRadarIconThinSharp } from "../static/sharp/c.js";
import { ChartRadarIconLight as ChartRadarIconLightSharpDuotone, ChartRadarIconRegular as ChartRadarIconRegularSharpDuotone, ChartRadarIconSolid as ChartRadarIconSolidSharpDuotone, ChartRadarIconThin as ChartRadarIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartRadarIconLightClassic,
    "regular": ChartRadarIconRegularClassic,
    "solid": ChartRadarIconSolidClassic,
    "thin": ChartRadarIconThinClassic,
  },
  "duotone": {
    "default": ChartRadarIconDefaultDuotone,
    "light": ChartRadarIconLightDuotone,
    "regular": ChartRadarIconRegularDuotone,
    "thin": ChartRadarIconThinDuotone,
  },
  "sharp": {
    "light": ChartRadarIconLightSharp,
    "regular": ChartRadarIconRegularSharp,
    "solid": ChartRadarIconSolidSharp,
    "thin": ChartRadarIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartRadarIconLightSharpDuotone,
    "regular": ChartRadarIconRegularSharpDuotone,
    "solid": ChartRadarIconSolidSharpDuotone,
    "thin": ChartRadarIconThinSharpDuotone,
  },
};

export const ChartRadarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

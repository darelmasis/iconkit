import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartWaterfallIconLight as ChartWaterfallIconLightClassic, ChartWaterfallIconRegular as ChartWaterfallIconRegularClassic, ChartWaterfallIconSolid as ChartWaterfallIconSolidClassic, ChartWaterfallIconThin as ChartWaterfallIconThinClassic } from "../static/classic/c.js";
import { ChartWaterfallIconDefault as ChartWaterfallIconDefaultDuotone, ChartWaterfallIconLight as ChartWaterfallIconLightDuotone, ChartWaterfallIconRegular as ChartWaterfallIconRegularDuotone, ChartWaterfallIconThin as ChartWaterfallIconThinDuotone } from "../static/duotone/c.js";
import { ChartWaterfallIconLight as ChartWaterfallIconLightSharp, ChartWaterfallIconRegular as ChartWaterfallIconRegularSharp, ChartWaterfallIconSolid as ChartWaterfallIconSolidSharp, ChartWaterfallIconThin as ChartWaterfallIconThinSharp } from "../static/sharp/c.js";
import { ChartWaterfallIconLight as ChartWaterfallIconLightSharpDuotone, ChartWaterfallIconRegular as ChartWaterfallIconRegularSharpDuotone, ChartWaterfallIconSolid as ChartWaterfallIconSolidSharpDuotone, ChartWaterfallIconThin as ChartWaterfallIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartWaterfallIconLightClassic,
    "regular": ChartWaterfallIconRegularClassic,
    "solid": ChartWaterfallIconSolidClassic,
    "thin": ChartWaterfallIconThinClassic,
  },
  "duotone": {
    "default": ChartWaterfallIconDefaultDuotone,
    "light": ChartWaterfallIconLightDuotone,
    "regular": ChartWaterfallIconRegularDuotone,
    "thin": ChartWaterfallIconThinDuotone,
  },
  "sharp": {
    "light": ChartWaterfallIconLightSharp,
    "regular": ChartWaterfallIconRegularSharp,
    "solid": ChartWaterfallIconSolidSharp,
    "thin": ChartWaterfallIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartWaterfallIconLightSharpDuotone,
    "regular": ChartWaterfallIconRegularSharpDuotone,
    "solid": ChartWaterfallIconSolidSharpDuotone,
    "thin": ChartWaterfallIconThinSharpDuotone,
  },
};

export const ChartWaterfallIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

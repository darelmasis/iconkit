import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartCandlestickIconLight as ChartCandlestickIconLightClassic, ChartCandlestickIconRegular as ChartCandlestickIconRegularClassic, ChartCandlestickIconSolid as ChartCandlestickIconSolidClassic, ChartCandlestickIconThin as ChartCandlestickIconThinClassic } from "../static/classic/c.js";
import { ChartCandlestickIconDefault as ChartCandlestickIconDefaultDuotone, ChartCandlestickIconLight as ChartCandlestickIconLightDuotone, ChartCandlestickIconRegular as ChartCandlestickIconRegularDuotone, ChartCandlestickIconThin as ChartCandlestickIconThinDuotone } from "../static/duotone/c.js";
import { ChartCandlestickIconLight as ChartCandlestickIconLightSharp, ChartCandlestickIconRegular as ChartCandlestickIconRegularSharp, ChartCandlestickIconSolid as ChartCandlestickIconSolidSharp, ChartCandlestickIconThin as ChartCandlestickIconThinSharp } from "../static/sharp/c.js";
import { ChartCandlestickIconLight as ChartCandlestickIconLightSharpDuotone, ChartCandlestickIconRegular as ChartCandlestickIconRegularSharpDuotone, ChartCandlestickIconSolid as ChartCandlestickIconSolidSharpDuotone, ChartCandlestickIconThin as ChartCandlestickIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartCandlestickIconLightClassic,
    "regular": ChartCandlestickIconRegularClassic,
    "solid": ChartCandlestickIconSolidClassic,
    "thin": ChartCandlestickIconThinClassic,
  },
  "duotone": {
    "default": ChartCandlestickIconDefaultDuotone,
    "light": ChartCandlestickIconLightDuotone,
    "regular": ChartCandlestickIconRegularDuotone,
    "thin": ChartCandlestickIconThinDuotone,
  },
  "sharp": {
    "light": ChartCandlestickIconLightSharp,
    "regular": ChartCandlestickIconRegularSharp,
    "solid": ChartCandlestickIconSolidSharp,
    "thin": ChartCandlestickIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartCandlestickIconLightSharpDuotone,
    "regular": ChartCandlestickIconRegularSharpDuotone,
    "solid": ChartCandlestickIconSolidSharpDuotone,
    "thin": ChartCandlestickIconThinSharpDuotone,
  },
};

export const ChartCandlestickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

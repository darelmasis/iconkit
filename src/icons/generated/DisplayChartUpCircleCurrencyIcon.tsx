import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DisplayChartUpCircleCurrencyIconLight as DisplayChartUpCircleCurrencyIconLightClassic, DisplayChartUpCircleCurrencyIconRegular as DisplayChartUpCircleCurrencyIconRegularClassic, DisplayChartUpCircleCurrencyIconSolid as DisplayChartUpCircleCurrencyIconSolidClassic, DisplayChartUpCircleCurrencyIconThin as DisplayChartUpCircleCurrencyIconThinClassic } from "../static/classic/d.js";
import { DisplayChartUpCircleCurrencyIconDefault as DisplayChartUpCircleCurrencyIconDefaultDuotone, DisplayChartUpCircleCurrencyIconLight as DisplayChartUpCircleCurrencyIconLightDuotone, DisplayChartUpCircleCurrencyIconRegular as DisplayChartUpCircleCurrencyIconRegularDuotone, DisplayChartUpCircleCurrencyIconThin as DisplayChartUpCircleCurrencyIconThinDuotone } from "../static/duotone/d.js";
import { DisplayChartUpCircleCurrencyIconLight as DisplayChartUpCircleCurrencyIconLightSharp, DisplayChartUpCircleCurrencyIconRegular as DisplayChartUpCircleCurrencyIconRegularSharp, DisplayChartUpCircleCurrencyIconSolid as DisplayChartUpCircleCurrencyIconSolidSharp, DisplayChartUpCircleCurrencyIconThin as DisplayChartUpCircleCurrencyIconThinSharp } from "../static/sharp/d.js";
import { DisplayChartUpCircleCurrencyIconLight as DisplayChartUpCircleCurrencyIconLightSharpDuotone, DisplayChartUpCircleCurrencyIconRegular as DisplayChartUpCircleCurrencyIconRegularSharpDuotone, DisplayChartUpCircleCurrencyIconSolid as DisplayChartUpCircleCurrencyIconSolidSharpDuotone, DisplayChartUpCircleCurrencyIconThin as DisplayChartUpCircleCurrencyIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DisplayChartUpCircleCurrencyIconLightClassic,
    "regular": DisplayChartUpCircleCurrencyIconRegularClassic,
    "solid": DisplayChartUpCircleCurrencyIconSolidClassic,
    "thin": DisplayChartUpCircleCurrencyIconThinClassic,
  },
  "duotone": {
    "default": DisplayChartUpCircleCurrencyIconDefaultDuotone,
    "light": DisplayChartUpCircleCurrencyIconLightDuotone,
    "regular": DisplayChartUpCircleCurrencyIconRegularDuotone,
    "thin": DisplayChartUpCircleCurrencyIconThinDuotone,
  },
  "sharp": {
    "light": DisplayChartUpCircleCurrencyIconLightSharp,
    "regular": DisplayChartUpCircleCurrencyIconRegularSharp,
    "solid": DisplayChartUpCircleCurrencyIconSolidSharp,
    "thin": DisplayChartUpCircleCurrencyIconThinSharp,
  },
  "sharp-duotone": {
    "light": DisplayChartUpCircleCurrencyIconLightSharpDuotone,
    "regular": DisplayChartUpCircleCurrencyIconRegularSharpDuotone,
    "solid": DisplayChartUpCircleCurrencyIconSolidSharpDuotone,
    "thin": DisplayChartUpCircleCurrencyIconThinSharpDuotone,
  },
};

export const DisplayChartUpCircleCurrencyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

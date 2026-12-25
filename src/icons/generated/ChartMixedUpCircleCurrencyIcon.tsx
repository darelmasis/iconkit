import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartMixedUpCircleCurrencyIconLight as ChartMixedUpCircleCurrencyIconLightClassic, ChartMixedUpCircleCurrencyIconRegular as ChartMixedUpCircleCurrencyIconRegularClassic, ChartMixedUpCircleCurrencyIconSolid as ChartMixedUpCircleCurrencyIconSolidClassic, ChartMixedUpCircleCurrencyIconThin as ChartMixedUpCircleCurrencyIconThinClassic } from "../static/classic/c.js";
import { ChartMixedUpCircleCurrencyIconDefault as ChartMixedUpCircleCurrencyIconDefaultDuotone, ChartMixedUpCircleCurrencyIconLight as ChartMixedUpCircleCurrencyIconLightDuotone, ChartMixedUpCircleCurrencyIconRegular as ChartMixedUpCircleCurrencyIconRegularDuotone, ChartMixedUpCircleCurrencyIconThin as ChartMixedUpCircleCurrencyIconThinDuotone } from "../static/duotone/c.js";
import { ChartMixedUpCircleCurrencyIconLight as ChartMixedUpCircleCurrencyIconLightSharp, ChartMixedUpCircleCurrencyIconRegular as ChartMixedUpCircleCurrencyIconRegularSharp, ChartMixedUpCircleCurrencyIconSolid as ChartMixedUpCircleCurrencyIconSolidSharp, ChartMixedUpCircleCurrencyIconThin as ChartMixedUpCircleCurrencyIconThinSharp } from "../static/sharp/c.js";
import { ChartMixedUpCircleCurrencyIconLight as ChartMixedUpCircleCurrencyIconLightSharpDuotone, ChartMixedUpCircleCurrencyIconRegular as ChartMixedUpCircleCurrencyIconRegularSharpDuotone, ChartMixedUpCircleCurrencyIconSolid as ChartMixedUpCircleCurrencyIconSolidSharpDuotone, ChartMixedUpCircleCurrencyIconThin as ChartMixedUpCircleCurrencyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartMixedUpCircleCurrencyIconLightClassic,
    "regular": ChartMixedUpCircleCurrencyIconRegularClassic,
    "solid": ChartMixedUpCircleCurrencyIconSolidClassic,
    "thin": ChartMixedUpCircleCurrencyIconThinClassic,
  },
  "duotone": {
    "default": ChartMixedUpCircleCurrencyIconDefaultDuotone,
    "light": ChartMixedUpCircleCurrencyIconLightDuotone,
    "regular": ChartMixedUpCircleCurrencyIconRegularDuotone,
    "thin": ChartMixedUpCircleCurrencyIconThinDuotone,
  },
  "sharp": {
    "light": ChartMixedUpCircleCurrencyIconLightSharp,
    "regular": ChartMixedUpCircleCurrencyIconRegularSharp,
    "solid": ChartMixedUpCircleCurrencyIconSolidSharp,
    "thin": ChartMixedUpCircleCurrencyIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartMixedUpCircleCurrencyIconLightSharpDuotone,
    "regular": ChartMixedUpCircleCurrencyIconRegularSharpDuotone,
    "solid": ChartMixedUpCircleCurrencyIconSolidSharpDuotone,
    "thin": ChartMixedUpCircleCurrencyIconThinSharpDuotone,
  },
};

export const ChartMixedUpCircleCurrencyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartPieSimpleCircleCurrencyIconLight as ChartPieSimpleCircleCurrencyIconLightClassic, ChartPieSimpleCircleCurrencyIconRegular as ChartPieSimpleCircleCurrencyIconRegularClassic, ChartPieSimpleCircleCurrencyIconSolid as ChartPieSimpleCircleCurrencyIconSolidClassic, ChartPieSimpleCircleCurrencyIconThin as ChartPieSimpleCircleCurrencyIconThinClassic } from "../static/classic/c.js";
import { ChartPieSimpleCircleCurrencyIconDefault as ChartPieSimpleCircleCurrencyIconDefaultDuotone, ChartPieSimpleCircleCurrencyIconLight as ChartPieSimpleCircleCurrencyIconLightDuotone, ChartPieSimpleCircleCurrencyIconRegular as ChartPieSimpleCircleCurrencyIconRegularDuotone, ChartPieSimpleCircleCurrencyIconThin as ChartPieSimpleCircleCurrencyIconThinDuotone } from "../static/duotone/c.js";
import { ChartPieSimpleCircleCurrencyIconLight as ChartPieSimpleCircleCurrencyIconLightSharp, ChartPieSimpleCircleCurrencyIconRegular as ChartPieSimpleCircleCurrencyIconRegularSharp, ChartPieSimpleCircleCurrencyIconSolid as ChartPieSimpleCircleCurrencyIconSolidSharp, ChartPieSimpleCircleCurrencyIconThin as ChartPieSimpleCircleCurrencyIconThinSharp } from "../static/sharp/c.js";
import { ChartPieSimpleCircleCurrencyIconLight as ChartPieSimpleCircleCurrencyIconLightSharpDuotone, ChartPieSimpleCircleCurrencyIconRegular as ChartPieSimpleCircleCurrencyIconRegularSharpDuotone, ChartPieSimpleCircleCurrencyIconSolid as ChartPieSimpleCircleCurrencyIconSolidSharpDuotone, ChartPieSimpleCircleCurrencyIconThin as ChartPieSimpleCircleCurrencyIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartPieSimpleCircleCurrencyIconLightClassic,
    "regular": ChartPieSimpleCircleCurrencyIconRegularClassic,
    "solid": ChartPieSimpleCircleCurrencyIconSolidClassic,
    "thin": ChartPieSimpleCircleCurrencyIconThinClassic,
  },
  "duotone": {
    "default": ChartPieSimpleCircleCurrencyIconDefaultDuotone,
    "light": ChartPieSimpleCircleCurrencyIconLightDuotone,
    "regular": ChartPieSimpleCircleCurrencyIconRegularDuotone,
    "thin": ChartPieSimpleCircleCurrencyIconThinDuotone,
  },
  "sharp": {
    "light": ChartPieSimpleCircleCurrencyIconLightSharp,
    "regular": ChartPieSimpleCircleCurrencyIconRegularSharp,
    "solid": ChartPieSimpleCircleCurrencyIconSolidSharp,
    "thin": ChartPieSimpleCircleCurrencyIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartPieSimpleCircleCurrencyIconLightSharpDuotone,
    "regular": ChartPieSimpleCircleCurrencyIconRegularSharpDuotone,
    "solid": ChartPieSimpleCircleCurrencyIconSolidSharpDuotone,
    "thin": ChartPieSimpleCircleCurrencyIconThinSharpDuotone,
  },
};

export const ChartPieSimpleCircleCurrencyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

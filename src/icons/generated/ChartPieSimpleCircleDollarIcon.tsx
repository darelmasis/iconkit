import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartPieSimpleCircleDollarIconLight as ChartPieSimpleCircleDollarIconLightClassic, ChartPieSimpleCircleDollarIconRegular as ChartPieSimpleCircleDollarIconRegularClassic, ChartPieSimpleCircleDollarIconSolid as ChartPieSimpleCircleDollarIconSolidClassic, ChartPieSimpleCircleDollarIconThin as ChartPieSimpleCircleDollarIconThinClassic } from "../static/classic/c.js";
import { ChartPieSimpleCircleDollarIconDefault as ChartPieSimpleCircleDollarIconDefaultDuotone, ChartPieSimpleCircleDollarIconLight as ChartPieSimpleCircleDollarIconLightDuotone, ChartPieSimpleCircleDollarIconRegular as ChartPieSimpleCircleDollarIconRegularDuotone, ChartPieSimpleCircleDollarIconThin as ChartPieSimpleCircleDollarIconThinDuotone } from "../static/duotone/c.js";
import { ChartPieSimpleCircleDollarIconLight as ChartPieSimpleCircleDollarIconLightSharp, ChartPieSimpleCircleDollarIconRegular as ChartPieSimpleCircleDollarIconRegularSharp, ChartPieSimpleCircleDollarIconSolid as ChartPieSimpleCircleDollarIconSolidSharp, ChartPieSimpleCircleDollarIconThin as ChartPieSimpleCircleDollarIconThinSharp } from "../static/sharp/c.js";
import { ChartPieSimpleCircleDollarIconLight as ChartPieSimpleCircleDollarIconLightSharpDuotone, ChartPieSimpleCircleDollarIconRegular as ChartPieSimpleCircleDollarIconRegularSharpDuotone, ChartPieSimpleCircleDollarIconSolid as ChartPieSimpleCircleDollarIconSolidSharpDuotone, ChartPieSimpleCircleDollarIconThin as ChartPieSimpleCircleDollarIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartPieSimpleCircleDollarIconLightClassic,
    "regular": ChartPieSimpleCircleDollarIconRegularClassic,
    "solid": ChartPieSimpleCircleDollarIconSolidClassic,
    "thin": ChartPieSimpleCircleDollarIconThinClassic,
  },
  "duotone": {
    "default": ChartPieSimpleCircleDollarIconDefaultDuotone,
    "light": ChartPieSimpleCircleDollarIconLightDuotone,
    "regular": ChartPieSimpleCircleDollarIconRegularDuotone,
    "thin": ChartPieSimpleCircleDollarIconThinDuotone,
  },
  "sharp": {
    "light": ChartPieSimpleCircleDollarIconLightSharp,
    "regular": ChartPieSimpleCircleDollarIconRegularSharp,
    "solid": ChartPieSimpleCircleDollarIconSolidSharp,
    "thin": ChartPieSimpleCircleDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartPieSimpleCircleDollarIconLightSharpDuotone,
    "regular": ChartPieSimpleCircleDollarIconRegularSharpDuotone,
    "solid": ChartPieSimpleCircleDollarIconSolidSharpDuotone,
    "thin": ChartPieSimpleCircleDollarIconThinSharpDuotone,
  },
};

export const ChartPieSimpleCircleDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartGanttIconLight as ChartGanttIconLightClassic, ChartGanttIconRegular as ChartGanttIconRegularClassic, ChartGanttIconSolid as ChartGanttIconSolidClassic, ChartGanttIconThin as ChartGanttIconThinClassic } from "../static/classic/c.js";
import { ChartGanttIconDefault as ChartGanttIconDefaultDuotone, ChartGanttIconLight as ChartGanttIconLightDuotone, ChartGanttIconRegular as ChartGanttIconRegularDuotone, ChartGanttIconThin as ChartGanttIconThinDuotone } from "../static/duotone/c.js";
import { ChartGanttIconLight as ChartGanttIconLightSharp, ChartGanttIconRegular as ChartGanttIconRegularSharp, ChartGanttIconSolid as ChartGanttIconSolidSharp, ChartGanttIconThin as ChartGanttIconThinSharp } from "../static/sharp/c.js";
import { ChartGanttIconLight as ChartGanttIconLightSharpDuotone, ChartGanttIconRegular as ChartGanttIconRegularSharpDuotone, ChartGanttIconSolid as ChartGanttIconSolidSharpDuotone, ChartGanttIconThin as ChartGanttIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartGanttIconLightClassic,
    "regular": ChartGanttIconRegularClassic,
    "solid": ChartGanttIconSolidClassic,
    "thin": ChartGanttIconThinClassic,
  },
  "duotone": {
    "default": ChartGanttIconDefaultDuotone,
    "light": ChartGanttIconLightDuotone,
    "regular": ChartGanttIconRegularDuotone,
    "thin": ChartGanttIconThinDuotone,
  },
  "sharp": {
    "light": ChartGanttIconLightSharp,
    "regular": ChartGanttIconRegularSharp,
    "solid": ChartGanttIconSolidSharp,
    "thin": ChartGanttIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartGanttIconLightSharpDuotone,
    "regular": ChartGanttIconRegularSharpDuotone,
    "solid": ChartGanttIconSolidSharpDuotone,
    "thin": ChartGanttIconThinSharpDuotone,
  },
};

export const ChartGanttIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

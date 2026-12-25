import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartPyramidIconLight as ChartPyramidIconLightClassic, ChartPyramidIconRegular as ChartPyramidIconRegularClassic, ChartPyramidIconSolid as ChartPyramidIconSolidClassic, ChartPyramidIconThin as ChartPyramidIconThinClassic } from "../static/classic/c.js";
import { ChartPyramidIconDefault as ChartPyramidIconDefaultDuotone, ChartPyramidIconLight as ChartPyramidIconLightDuotone, ChartPyramidIconRegular as ChartPyramidIconRegularDuotone, ChartPyramidIconThin as ChartPyramidIconThinDuotone } from "../static/duotone/c.js";
import { ChartPyramidIconLight as ChartPyramidIconLightSharp, ChartPyramidIconRegular as ChartPyramidIconRegularSharp, ChartPyramidIconSolid as ChartPyramidIconSolidSharp, ChartPyramidIconThin as ChartPyramidIconThinSharp } from "../static/sharp/c.js";
import { ChartPyramidIconLight as ChartPyramidIconLightSharpDuotone, ChartPyramidIconRegular as ChartPyramidIconRegularSharpDuotone, ChartPyramidIconSolid as ChartPyramidIconSolidSharpDuotone, ChartPyramidIconThin as ChartPyramidIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartPyramidIconLightClassic,
    "regular": ChartPyramidIconRegularClassic,
    "solid": ChartPyramidIconSolidClassic,
    "thin": ChartPyramidIconThinClassic,
  },
  "duotone": {
    "default": ChartPyramidIconDefaultDuotone,
    "light": ChartPyramidIconLightDuotone,
    "regular": ChartPyramidIconRegularDuotone,
    "thin": ChartPyramidIconThinDuotone,
  },
  "sharp": {
    "light": ChartPyramidIconLightSharp,
    "regular": ChartPyramidIconRegularSharp,
    "solid": ChartPyramidIconSolidSharp,
    "thin": ChartPyramidIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartPyramidIconLightSharpDuotone,
    "regular": ChartPyramidIconRegularSharpDuotone,
    "solid": ChartPyramidIconSolidSharpDuotone,
    "thin": ChartPyramidIconThinSharpDuotone,
  },
};

export const ChartPyramidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

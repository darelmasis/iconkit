import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartLineUpDownIconLight as ChartLineUpDownIconLightClassic, ChartLineUpDownIconRegular as ChartLineUpDownIconRegularClassic, ChartLineUpDownIconSolid as ChartLineUpDownIconSolidClassic, ChartLineUpDownIconThin as ChartLineUpDownIconThinClassic } from "../static/classic/c.js";
import { ChartLineUpDownIconDefault as ChartLineUpDownIconDefaultDuotone, ChartLineUpDownIconLight as ChartLineUpDownIconLightDuotone, ChartLineUpDownIconRegular as ChartLineUpDownIconRegularDuotone, ChartLineUpDownIconThin as ChartLineUpDownIconThinDuotone } from "../static/duotone/c.js";
import { ChartLineUpDownIconLight as ChartLineUpDownIconLightSharp, ChartLineUpDownIconRegular as ChartLineUpDownIconRegularSharp, ChartLineUpDownIconSolid as ChartLineUpDownIconSolidSharp, ChartLineUpDownIconThin as ChartLineUpDownIconThinSharp } from "../static/sharp/c.js";
import { ChartLineUpDownIconLight as ChartLineUpDownIconLightSharpDuotone, ChartLineUpDownIconRegular as ChartLineUpDownIconRegularSharpDuotone, ChartLineUpDownIconSolid as ChartLineUpDownIconSolidSharpDuotone, ChartLineUpDownIconThin as ChartLineUpDownIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartLineUpDownIconLightClassic,
    "regular": ChartLineUpDownIconRegularClassic,
    "solid": ChartLineUpDownIconSolidClassic,
    "thin": ChartLineUpDownIconThinClassic,
  },
  "duotone": {
    "default": ChartLineUpDownIconDefaultDuotone,
    "light": ChartLineUpDownIconLightDuotone,
    "regular": ChartLineUpDownIconRegularDuotone,
    "thin": ChartLineUpDownIconThinDuotone,
  },
  "sharp": {
    "light": ChartLineUpDownIconLightSharp,
    "regular": ChartLineUpDownIconRegularSharp,
    "solid": ChartLineUpDownIconSolidSharp,
    "thin": ChartLineUpDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartLineUpDownIconLightSharpDuotone,
    "regular": ChartLineUpDownIconRegularSharpDuotone,
    "solid": ChartLineUpDownIconSolidSharpDuotone,
    "thin": ChartLineUpDownIconThinSharpDuotone,
  },
};

export const ChartLineUpDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartScatterIconLight as ChartScatterIconLightClassic, ChartScatterIconRegular as ChartScatterIconRegularClassic, ChartScatterIconSolid as ChartScatterIconSolidClassic, ChartScatterIconThin as ChartScatterIconThinClassic } from "../static/classic/c.js";
import { ChartScatterIconDefault as ChartScatterIconDefaultDuotone, ChartScatterIconLight as ChartScatterIconLightDuotone, ChartScatterIconRegular as ChartScatterIconRegularDuotone, ChartScatterIconThin as ChartScatterIconThinDuotone } from "../static/duotone/c.js";
import { ChartScatterIconLight as ChartScatterIconLightSharp, ChartScatterIconRegular as ChartScatterIconRegularSharp, ChartScatterIconSolid as ChartScatterIconSolidSharp, ChartScatterIconThin as ChartScatterIconThinSharp } from "../static/sharp/c.js";
import { ChartScatterIconLight as ChartScatterIconLightSharpDuotone, ChartScatterIconRegular as ChartScatterIconRegularSharpDuotone, ChartScatterIconSolid as ChartScatterIconSolidSharpDuotone, ChartScatterIconThin as ChartScatterIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartScatterIconLightClassic,
    "regular": ChartScatterIconRegularClassic,
    "solid": ChartScatterIconSolidClassic,
    "thin": ChartScatterIconThinClassic,
  },
  "duotone": {
    "default": ChartScatterIconDefaultDuotone,
    "light": ChartScatterIconLightDuotone,
    "regular": ChartScatterIconRegularDuotone,
    "thin": ChartScatterIconThinDuotone,
  },
  "sharp": {
    "light": ChartScatterIconLightSharp,
    "regular": ChartScatterIconRegularSharp,
    "solid": ChartScatterIconSolidSharp,
    "thin": ChartScatterIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartScatterIconLightSharpDuotone,
    "regular": ChartScatterIconRegularSharpDuotone,
    "solid": ChartScatterIconSolidSharpDuotone,
    "thin": ChartScatterIconThinSharpDuotone,
  },
};

export const ChartScatterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

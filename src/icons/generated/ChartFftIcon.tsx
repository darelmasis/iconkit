import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartFftIconLight as ChartFftIconLightClassic, ChartFftIconRegular as ChartFftIconRegularClassic, ChartFftIconSolid as ChartFftIconSolidClassic, ChartFftIconThin as ChartFftIconThinClassic } from "../static/classic/c.js";
import { ChartFftIconDefault as ChartFftIconDefaultDuotone, ChartFftIconLight as ChartFftIconLightDuotone, ChartFftIconRegular as ChartFftIconRegularDuotone, ChartFftIconThin as ChartFftIconThinDuotone } from "../static/duotone/c.js";
import { ChartFftIconLight as ChartFftIconLightSharp, ChartFftIconRegular as ChartFftIconRegularSharp, ChartFftIconSolid as ChartFftIconSolidSharp, ChartFftIconThin as ChartFftIconThinSharp } from "../static/sharp/c.js";
import { ChartFftIconLight as ChartFftIconLightSharpDuotone, ChartFftIconRegular as ChartFftIconRegularSharpDuotone, ChartFftIconSolid as ChartFftIconSolidSharpDuotone, ChartFftIconThin as ChartFftIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartFftIconLightClassic,
    "regular": ChartFftIconRegularClassic,
    "solid": ChartFftIconSolidClassic,
    "thin": ChartFftIconThinClassic,
  },
  "duotone": {
    "default": ChartFftIconDefaultDuotone,
    "light": ChartFftIconLightDuotone,
    "regular": ChartFftIconRegularDuotone,
    "thin": ChartFftIconThinDuotone,
  },
  "sharp": {
    "light": ChartFftIconLightSharp,
    "regular": ChartFftIconRegularSharp,
    "solid": ChartFftIconSolidSharp,
    "thin": ChartFftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartFftIconLightSharpDuotone,
    "regular": ChartFftIconRegularSharpDuotone,
    "solid": ChartFftIconSolidSharpDuotone,
    "thin": ChartFftIconThinSharpDuotone,
  },
};

export const ChartFftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

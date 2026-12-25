import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartLineIconLight as ChartLineIconLightClassic, ChartLineIconRegular as ChartLineIconRegularClassic, ChartLineIconSolid as ChartLineIconSolidClassic, ChartLineIconThin as ChartLineIconThinClassic } from "../static/classic/c.js";
import { ChartLineIconDefault as ChartLineIconDefaultDuotone, ChartLineIconLight as ChartLineIconLightDuotone, ChartLineIconRegular as ChartLineIconRegularDuotone, ChartLineIconThin as ChartLineIconThinDuotone } from "../static/duotone/c.js";
import { ChartLineIconLight as ChartLineIconLightSharp, ChartLineIconRegular as ChartLineIconRegularSharp, ChartLineIconSolid as ChartLineIconSolidSharp, ChartLineIconThin as ChartLineIconThinSharp } from "../static/sharp/c.js";
import { ChartLineIconLight as ChartLineIconLightSharpDuotone, ChartLineIconRegular as ChartLineIconRegularSharpDuotone, ChartLineIconSolid as ChartLineIconSolidSharpDuotone, ChartLineIconThin as ChartLineIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartLineIconLightClassic,
    "regular": ChartLineIconRegularClassic,
    "solid": ChartLineIconSolidClassic,
    "thin": ChartLineIconThinClassic,
  },
  "duotone": {
    "default": ChartLineIconDefaultDuotone,
    "light": ChartLineIconLightDuotone,
    "regular": ChartLineIconRegularDuotone,
    "thin": ChartLineIconThinDuotone,
  },
  "sharp": {
    "light": ChartLineIconLightSharp,
    "regular": ChartLineIconRegularSharp,
    "solid": ChartLineIconSolidSharp,
    "thin": ChartLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartLineIconLightSharpDuotone,
    "regular": ChartLineIconRegularSharpDuotone,
    "solid": ChartLineIconSolidSharpDuotone,
    "thin": ChartLineIconThinSharpDuotone,
  },
};

export const ChartLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

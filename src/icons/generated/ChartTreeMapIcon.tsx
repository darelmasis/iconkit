import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartTreeMapIconLight as ChartTreeMapIconLightClassic, ChartTreeMapIconRegular as ChartTreeMapIconRegularClassic, ChartTreeMapIconSolid as ChartTreeMapIconSolidClassic, ChartTreeMapIconThin as ChartTreeMapIconThinClassic } from "../static/classic/c.js";
import { ChartTreeMapIconDefault as ChartTreeMapIconDefaultDuotone, ChartTreeMapIconLight as ChartTreeMapIconLightDuotone, ChartTreeMapIconRegular as ChartTreeMapIconRegularDuotone, ChartTreeMapIconThin as ChartTreeMapIconThinDuotone } from "../static/duotone/c.js";
import { ChartTreeMapIconLight as ChartTreeMapIconLightSharp, ChartTreeMapIconRegular as ChartTreeMapIconRegularSharp, ChartTreeMapIconSolid as ChartTreeMapIconSolidSharp, ChartTreeMapIconThin as ChartTreeMapIconThinSharp } from "../static/sharp/c.js";
import { ChartTreeMapIconLight as ChartTreeMapIconLightSharpDuotone, ChartTreeMapIconRegular as ChartTreeMapIconRegularSharpDuotone, ChartTreeMapIconSolid as ChartTreeMapIconSolidSharpDuotone, ChartTreeMapIconThin as ChartTreeMapIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartTreeMapIconLightClassic,
    "regular": ChartTreeMapIconRegularClassic,
    "solid": ChartTreeMapIconSolidClassic,
    "thin": ChartTreeMapIconThinClassic,
  },
  "duotone": {
    "default": ChartTreeMapIconDefaultDuotone,
    "light": ChartTreeMapIconLightDuotone,
    "regular": ChartTreeMapIconRegularDuotone,
    "thin": ChartTreeMapIconThinDuotone,
  },
  "sharp": {
    "light": ChartTreeMapIconLightSharp,
    "regular": ChartTreeMapIconRegularSharp,
    "solid": ChartTreeMapIconSolidSharp,
    "thin": ChartTreeMapIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartTreeMapIconLightSharpDuotone,
    "regular": ChartTreeMapIconRegularSharpDuotone,
    "solid": ChartTreeMapIconSolidSharpDuotone,
    "thin": ChartTreeMapIconThinSharpDuotone,
  },
};

export const ChartTreeMapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

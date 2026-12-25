import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartLineUpIconLight as ChartLineUpIconLightClassic, ChartLineUpIconRegular as ChartLineUpIconRegularClassic, ChartLineUpIconSolid as ChartLineUpIconSolidClassic, ChartLineUpIconThin as ChartLineUpIconThinClassic } from "../static/classic/c.js";
import { ChartLineUpIconDefault as ChartLineUpIconDefaultDuotone, ChartLineUpIconLight as ChartLineUpIconLightDuotone, ChartLineUpIconRegular as ChartLineUpIconRegularDuotone, ChartLineUpIconThin as ChartLineUpIconThinDuotone } from "../static/duotone/c.js";
import { ChartLineUpIconLight as ChartLineUpIconLightSharp, ChartLineUpIconRegular as ChartLineUpIconRegularSharp, ChartLineUpIconSolid as ChartLineUpIconSolidSharp, ChartLineUpIconThin as ChartLineUpIconThinSharp } from "../static/sharp/c.js";
import { ChartLineUpIconLight as ChartLineUpIconLightSharpDuotone, ChartLineUpIconRegular as ChartLineUpIconRegularSharpDuotone, ChartLineUpIconSolid as ChartLineUpIconSolidSharpDuotone, ChartLineUpIconThin as ChartLineUpIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartLineUpIconLightClassic,
    "regular": ChartLineUpIconRegularClassic,
    "solid": ChartLineUpIconSolidClassic,
    "thin": ChartLineUpIconThinClassic,
  },
  "duotone": {
    "default": ChartLineUpIconDefaultDuotone,
    "light": ChartLineUpIconLightDuotone,
    "regular": ChartLineUpIconRegularDuotone,
    "thin": ChartLineUpIconThinDuotone,
  },
  "sharp": {
    "light": ChartLineUpIconLightSharp,
    "regular": ChartLineUpIconRegularSharp,
    "solid": ChartLineUpIconSolidSharp,
    "thin": ChartLineUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartLineUpIconLightSharpDuotone,
    "regular": ChartLineUpIconRegularSharpDuotone,
    "solid": ChartLineUpIconSolidSharpDuotone,
    "thin": ChartLineUpIconThinSharpDuotone,
  },
};

export const ChartLineUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

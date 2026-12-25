import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartMixedUpCircleDollarIconLight as ChartMixedUpCircleDollarIconLightClassic, ChartMixedUpCircleDollarIconRegular as ChartMixedUpCircleDollarIconRegularClassic, ChartMixedUpCircleDollarIconSolid as ChartMixedUpCircleDollarIconSolidClassic, ChartMixedUpCircleDollarIconThin as ChartMixedUpCircleDollarIconThinClassic } from "../static/classic/c.js";
import { ChartMixedUpCircleDollarIconDefault as ChartMixedUpCircleDollarIconDefaultDuotone, ChartMixedUpCircleDollarIconLight as ChartMixedUpCircleDollarIconLightDuotone, ChartMixedUpCircleDollarIconRegular as ChartMixedUpCircleDollarIconRegularDuotone, ChartMixedUpCircleDollarIconThin as ChartMixedUpCircleDollarIconThinDuotone } from "../static/duotone/c.js";
import { ChartMixedUpCircleDollarIconLight as ChartMixedUpCircleDollarIconLightSharp, ChartMixedUpCircleDollarIconRegular as ChartMixedUpCircleDollarIconRegularSharp, ChartMixedUpCircleDollarIconSolid as ChartMixedUpCircleDollarIconSolidSharp, ChartMixedUpCircleDollarIconThin as ChartMixedUpCircleDollarIconThinSharp } from "../static/sharp/c.js";
import { ChartMixedUpCircleDollarIconLight as ChartMixedUpCircleDollarIconLightSharpDuotone, ChartMixedUpCircleDollarIconRegular as ChartMixedUpCircleDollarIconRegularSharpDuotone, ChartMixedUpCircleDollarIconSolid as ChartMixedUpCircleDollarIconSolidSharpDuotone, ChartMixedUpCircleDollarIconThin as ChartMixedUpCircleDollarIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartMixedUpCircleDollarIconLightClassic,
    "regular": ChartMixedUpCircleDollarIconRegularClassic,
    "solid": ChartMixedUpCircleDollarIconSolidClassic,
    "thin": ChartMixedUpCircleDollarIconThinClassic,
  },
  "duotone": {
    "default": ChartMixedUpCircleDollarIconDefaultDuotone,
    "light": ChartMixedUpCircleDollarIconLightDuotone,
    "regular": ChartMixedUpCircleDollarIconRegularDuotone,
    "thin": ChartMixedUpCircleDollarIconThinDuotone,
  },
  "sharp": {
    "light": ChartMixedUpCircleDollarIconLightSharp,
    "regular": ChartMixedUpCircleDollarIconRegularSharp,
    "solid": ChartMixedUpCircleDollarIconSolidSharp,
    "thin": ChartMixedUpCircleDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartMixedUpCircleDollarIconLightSharpDuotone,
    "regular": ChartMixedUpCircleDollarIconRegularSharpDuotone,
    "solid": ChartMixedUpCircleDollarIconSolidSharpDuotone,
    "thin": ChartMixedUpCircleDollarIconThinSharpDuotone,
  },
};

export const ChartMixedUpCircleDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DisplayChartUpCircleDollarIconLight as DisplayChartUpCircleDollarIconLightClassic, DisplayChartUpCircleDollarIconRegular as DisplayChartUpCircleDollarIconRegularClassic, DisplayChartUpCircleDollarIconSolid as DisplayChartUpCircleDollarIconSolidClassic, DisplayChartUpCircleDollarIconThin as DisplayChartUpCircleDollarIconThinClassic } from "../static/classic/d.js";
import { DisplayChartUpCircleDollarIconDefault as DisplayChartUpCircleDollarIconDefaultDuotone, DisplayChartUpCircleDollarIconLight as DisplayChartUpCircleDollarIconLightDuotone, DisplayChartUpCircleDollarIconRegular as DisplayChartUpCircleDollarIconRegularDuotone, DisplayChartUpCircleDollarIconThin as DisplayChartUpCircleDollarIconThinDuotone } from "../static/duotone/d.js";
import { DisplayChartUpCircleDollarIconLight as DisplayChartUpCircleDollarIconLightSharp, DisplayChartUpCircleDollarIconRegular as DisplayChartUpCircleDollarIconRegularSharp, DisplayChartUpCircleDollarIconSolid as DisplayChartUpCircleDollarIconSolidSharp, DisplayChartUpCircleDollarIconThin as DisplayChartUpCircleDollarIconThinSharp } from "../static/sharp/d.js";
import { DisplayChartUpCircleDollarIconLight as DisplayChartUpCircleDollarIconLightSharpDuotone, DisplayChartUpCircleDollarIconRegular as DisplayChartUpCircleDollarIconRegularSharpDuotone, DisplayChartUpCircleDollarIconSolid as DisplayChartUpCircleDollarIconSolidSharpDuotone, DisplayChartUpCircleDollarIconThin as DisplayChartUpCircleDollarIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DisplayChartUpCircleDollarIconLightClassic,
    "regular": DisplayChartUpCircleDollarIconRegularClassic,
    "solid": DisplayChartUpCircleDollarIconSolidClassic,
    "thin": DisplayChartUpCircleDollarIconThinClassic,
  },
  "duotone": {
    "default": DisplayChartUpCircleDollarIconDefaultDuotone,
    "light": DisplayChartUpCircleDollarIconLightDuotone,
    "regular": DisplayChartUpCircleDollarIconRegularDuotone,
    "thin": DisplayChartUpCircleDollarIconThinDuotone,
  },
  "sharp": {
    "light": DisplayChartUpCircleDollarIconLightSharp,
    "regular": DisplayChartUpCircleDollarIconRegularSharp,
    "solid": DisplayChartUpCircleDollarIconSolidSharp,
    "thin": DisplayChartUpCircleDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": DisplayChartUpCircleDollarIconLightSharpDuotone,
    "regular": DisplayChartUpCircleDollarIconRegularSharpDuotone,
    "solid": DisplayChartUpCircleDollarIconSolidSharpDuotone,
    "thin": DisplayChartUpCircleDollarIconThinSharpDuotone,
  },
};

export const DisplayChartUpCircleDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

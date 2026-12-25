import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DisplayChartUpIconLight as DisplayChartUpIconLightClassic, DisplayChartUpIconRegular as DisplayChartUpIconRegularClassic, DisplayChartUpIconSolid as DisplayChartUpIconSolidClassic, DisplayChartUpIconThin as DisplayChartUpIconThinClassic } from "../static/classic/d.js";
import { DisplayChartUpIconDefault as DisplayChartUpIconDefaultDuotone, DisplayChartUpIconLight as DisplayChartUpIconLightDuotone, DisplayChartUpIconRegular as DisplayChartUpIconRegularDuotone, DisplayChartUpIconThin as DisplayChartUpIconThinDuotone } from "../static/duotone/d.js";
import { DisplayChartUpIconLight as DisplayChartUpIconLightSharp, DisplayChartUpIconRegular as DisplayChartUpIconRegularSharp, DisplayChartUpIconSolid as DisplayChartUpIconSolidSharp, DisplayChartUpIconThin as DisplayChartUpIconThinSharp } from "../static/sharp/d.js";
import { DisplayChartUpIconLight as DisplayChartUpIconLightSharpDuotone, DisplayChartUpIconRegular as DisplayChartUpIconRegularSharpDuotone, DisplayChartUpIconSolid as DisplayChartUpIconSolidSharpDuotone, DisplayChartUpIconThin as DisplayChartUpIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DisplayChartUpIconLightClassic,
    "regular": DisplayChartUpIconRegularClassic,
    "solid": DisplayChartUpIconSolidClassic,
    "thin": DisplayChartUpIconThinClassic,
  },
  "duotone": {
    "default": DisplayChartUpIconDefaultDuotone,
    "light": DisplayChartUpIconLightDuotone,
    "regular": DisplayChartUpIconRegularDuotone,
    "thin": DisplayChartUpIconThinDuotone,
  },
  "sharp": {
    "light": DisplayChartUpIconLightSharp,
    "regular": DisplayChartUpIconRegularSharp,
    "solid": DisplayChartUpIconSolidSharp,
    "thin": DisplayChartUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": DisplayChartUpIconLightSharpDuotone,
    "regular": DisplayChartUpIconRegularSharpDuotone,
    "solid": DisplayChartUpIconSolidSharpDuotone,
    "thin": DisplayChartUpIconThinSharpDuotone,
  },
};

export const DisplayChartUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

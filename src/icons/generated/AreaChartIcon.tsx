import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AreaChartIconLight as AreaChartIconLightClassic, AreaChartIconRegular as AreaChartIconRegularClassic, AreaChartIconSolid as AreaChartIconSolidClassic, AreaChartIconThin as AreaChartIconThinClassic } from "../static/classic/a.js";
import { AreaChartIconDefault as AreaChartIconDefaultDuotone, AreaChartIconLight as AreaChartIconLightDuotone, AreaChartIconRegular as AreaChartIconRegularDuotone, AreaChartIconThin as AreaChartIconThinDuotone } from "../static/duotone/a.js";
import { AreaChartIconLight as AreaChartIconLightSharp, AreaChartIconRegular as AreaChartIconRegularSharp, AreaChartIconSolid as AreaChartIconSolidSharp, AreaChartIconThin as AreaChartIconThinSharp } from "../static/sharp/a.js";
import { AreaChartIconLight as AreaChartIconLightSharpDuotone, AreaChartIconRegular as AreaChartIconRegularSharpDuotone, AreaChartIconSolid as AreaChartIconSolidSharpDuotone, AreaChartIconThin as AreaChartIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AreaChartIconLightClassic,
    "regular": AreaChartIconRegularClassic,
    "solid": AreaChartIconSolidClassic,
    "thin": AreaChartIconThinClassic,
  },
  "duotone": {
    "default": AreaChartIconDefaultDuotone,
    "light": AreaChartIconLightDuotone,
    "regular": AreaChartIconRegularDuotone,
    "thin": AreaChartIconThinDuotone,
  },
  "sharp": {
    "light": AreaChartIconLightSharp,
    "regular": AreaChartIconRegularSharp,
    "solid": AreaChartIconSolidSharp,
    "thin": AreaChartIconThinSharp,
  },
  "sharp-duotone": {
    "light": AreaChartIconLightSharpDuotone,
    "regular": AreaChartIconRegularSharpDuotone,
    "solid": AreaChartIconSolidSharpDuotone,
    "thin": AreaChartIconThinSharpDuotone,
  },
};

export const AreaChartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

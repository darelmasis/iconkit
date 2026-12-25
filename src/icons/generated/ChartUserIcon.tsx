import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartUserIconLight as ChartUserIconLightClassic, ChartUserIconRegular as ChartUserIconRegularClassic, ChartUserIconSolid as ChartUserIconSolidClassic, ChartUserIconThin as ChartUserIconThinClassic } from "../static/classic/c.js";
import { ChartUserIconDefault as ChartUserIconDefaultDuotone, ChartUserIconLight as ChartUserIconLightDuotone, ChartUserIconRegular as ChartUserIconRegularDuotone, ChartUserIconThin as ChartUserIconThinDuotone } from "../static/duotone/c.js";
import { ChartUserIconLight as ChartUserIconLightSharp, ChartUserIconRegular as ChartUserIconRegularSharp, ChartUserIconSolid as ChartUserIconSolidSharp, ChartUserIconThin as ChartUserIconThinSharp } from "../static/sharp/c.js";
import { ChartUserIconLight as ChartUserIconLightSharpDuotone, ChartUserIconRegular as ChartUserIconRegularSharpDuotone, ChartUserIconSolid as ChartUserIconSolidSharpDuotone, ChartUserIconThin as ChartUserIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartUserIconLightClassic,
    "regular": ChartUserIconRegularClassic,
    "solid": ChartUserIconSolidClassic,
    "thin": ChartUserIconThinClassic,
  },
  "duotone": {
    "default": ChartUserIconDefaultDuotone,
    "light": ChartUserIconLightDuotone,
    "regular": ChartUserIconRegularDuotone,
    "thin": ChartUserIconThinDuotone,
  },
  "sharp": {
    "light": ChartUserIconLightSharp,
    "regular": ChartUserIconRegularSharp,
    "solid": ChartUserIconSolidSharp,
    "thin": ChartUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartUserIconLightSharpDuotone,
    "regular": ChartUserIconRegularSharpDuotone,
    "solid": ChartUserIconSolidSharpDuotone,
    "thin": ChartUserIconThinSharpDuotone,
  },
};

export const ChartUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartSineIconLight as ChartSineIconLightClassic, ChartSineIconRegular as ChartSineIconRegularClassic, ChartSineIconSolid as ChartSineIconSolidClassic, ChartSineIconThin as ChartSineIconThinClassic } from "../static/classic/c.js";
import { ChartSineIconDefault as ChartSineIconDefaultDuotone, ChartSineIconLight as ChartSineIconLightDuotone, ChartSineIconRegular as ChartSineIconRegularDuotone, ChartSineIconThin as ChartSineIconThinDuotone } from "../static/duotone/c.js";
import { ChartSineIconLight as ChartSineIconLightSharp, ChartSineIconRegular as ChartSineIconRegularSharp, ChartSineIconSolid as ChartSineIconSolidSharp, ChartSineIconThin as ChartSineIconThinSharp } from "../static/sharp/c.js";
import { ChartSineIconLight as ChartSineIconLightSharpDuotone, ChartSineIconRegular as ChartSineIconRegularSharpDuotone, ChartSineIconSolid as ChartSineIconSolidSharpDuotone, ChartSineIconThin as ChartSineIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartSineIconLightClassic,
    "regular": ChartSineIconRegularClassic,
    "solid": ChartSineIconSolidClassic,
    "thin": ChartSineIconThinClassic,
  },
  "duotone": {
    "default": ChartSineIconDefaultDuotone,
    "light": ChartSineIconLightDuotone,
    "regular": ChartSineIconRegularDuotone,
    "thin": ChartSineIconThinDuotone,
  },
  "sharp": {
    "light": ChartSineIconLightSharp,
    "regular": ChartSineIconRegularSharp,
    "solid": ChartSineIconSolidSharp,
    "thin": ChartSineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartSineIconLightSharpDuotone,
    "regular": ChartSineIconRegularSharpDuotone,
    "solid": ChartSineIconSolidSharpDuotone,
    "thin": ChartSineIconThinSharpDuotone,
  },
};

export const ChartSineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

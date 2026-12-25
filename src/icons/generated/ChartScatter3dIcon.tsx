import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartScatter3dIconLight as ChartScatter3dIconLightClassic, ChartScatter3dIconRegular as ChartScatter3dIconRegularClassic, ChartScatter3dIconSolid as ChartScatter3dIconSolidClassic, ChartScatter3dIconThin as ChartScatter3dIconThinClassic } from "../static/classic/c.js";
import { ChartScatter3dIconDefault as ChartScatter3dIconDefaultDuotone, ChartScatter3dIconLight as ChartScatter3dIconLightDuotone, ChartScatter3dIconRegular as ChartScatter3dIconRegularDuotone, ChartScatter3dIconThin as ChartScatter3dIconThinDuotone } from "../static/duotone/c.js";
import { ChartScatter3dIconLight as ChartScatter3dIconLightSharp, ChartScatter3dIconRegular as ChartScatter3dIconRegularSharp, ChartScatter3dIconSolid as ChartScatter3dIconSolidSharp, ChartScatter3dIconThin as ChartScatter3dIconThinSharp } from "../static/sharp/c.js";
import { ChartScatter3dIconLight as ChartScatter3dIconLightSharpDuotone, ChartScatter3dIconRegular as ChartScatter3dIconRegularSharpDuotone, ChartScatter3dIconSolid as ChartScatter3dIconSolidSharpDuotone, ChartScatter3dIconThin as ChartScatter3dIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartScatter3dIconLightClassic,
    "regular": ChartScatter3dIconRegularClassic,
    "solid": ChartScatter3dIconSolidClassic,
    "thin": ChartScatter3dIconThinClassic,
  },
  "duotone": {
    "default": ChartScatter3dIconDefaultDuotone,
    "light": ChartScatter3dIconLightDuotone,
    "regular": ChartScatter3dIconRegularDuotone,
    "thin": ChartScatter3dIconThinDuotone,
  },
  "sharp": {
    "light": ChartScatter3dIconLightSharp,
    "regular": ChartScatter3dIconRegularSharp,
    "solid": ChartScatter3dIconSolidSharp,
    "thin": ChartScatter3dIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartScatter3dIconLightSharpDuotone,
    "regular": ChartScatter3dIconRegularSharpDuotone,
    "solid": ChartScatter3dIconSolidSharpDuotone,
    "thin": ChartScatter3dIconThinSharpDuotone,
  },
};

export const ChartScatter3dIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MagnifyingGlassChartIconLight as MagnifyingGlassChartIconLightClassic, MagnifyingGlassChartIconRegular as MagnifyingGlassChartIconRegularClassic, MagnifyingGlassChartIconSolid as MagnifyingGlassChartIconSolidClassic, MagnifyingGlassChartIconThin as MagnifyingGlassChartIconThinClassic } from "../static/classic/m.js";
import { MagnifyingGlassChartIconDefault as MagnifyingGlassChartIconDefaultDuotone, MagnifyingGlassChartIconLight as MagnifyingGlassChartIconLightDuotone, MagnifyingGlassChartIconRegular as MagnifyingGlassChartIconRegularDuotone, MagnifyingGlassChartIconThin as MagnifyingGlassChartIconThinDuotone } from "../static/duotone/m.js";
import { MagnifyingGlassChartIconLight as MagnifyingGlassChartIconLightSharp, MagnifyingGlassChartIconRegular as MagnifyingGlassChartIconRegularSharp, MagnifyingGlassChartIconSolid as MagnifyingGlassChartIconSolidSharp, MagnifyingGlassChartIconThin as MagnifyingGlassChartIconThinSharp } from "../static/sharp/m.js";
import { MagnifyingGlassChartIconLight as MagnifyingGlassChartIconLightSharpDuotone, MagnifyingGlassChartIconRegular as MagnifyingGlassChartIconRegularSharpDuotone, MagnifyingGlassChartIconSolid as MagnifyingGlassChartIconSolidSharpDuotone, MagnifyingGlassChartIconThin as MagnifyingGlassChartIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MagnifyingGlassChartIconLightClassic,
    "regular": MagnifyingGlassChartIconRegularClassic,
    "solid": MagnifyingGlassChartIconSolidClassic,
    "thin": MagnifyingGlassChartIconThinClassic,
  },
  "duotone": {
    "default": MagnifyingGlassChartIconDefaultDuotone,
    "light": MagnifyingGlassChartIconLightDuotone,
    "regular": MagnifyingGlassChartIconRegularDuotone,
    "thin": MagnifyingGlassChartIconThinDuotone,
  },
  "sharp": {
    "light": MagnifyingGlassChartIconLightSharp,
    "regular": MagnifyingGlassChartIconRegularSharp,
    "solid": MagnifyingGlassChartIconSolidSharp,
    "thin": MagnifyingGlassChartIconThinSharp,
  },
  "sharp-duotone": {
    "light": MagnifyingGlassChartIconLightSharpDuotone,
    "regular": MagnifyingGlassChartIconRegularSharpDuotone,
    "solid": MagnifyingGlassChartIconSolidSharpDuotone,
    "thin": MagnifyingGlassChartIconThinSharpDuotone,
  },
};

export const MagnifyingGlassChartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

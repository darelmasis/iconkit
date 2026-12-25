import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileChartPieIconLight as FileChartPieIconLightClassic, FileChartPieIconRegular as FileChartPieIconRegularClassic, FileChartPieIconSolid as FileChartPieIconSolidClassic, FileChartPieIconThin as FileChartPieIconThinClassic } from "../static/classic/f.js";
import { FileChartPieIconDefault as FileChartPieIconDefaultDuotone, FileChartPieIconLight as FileChartPieIconLightDuotone, FileChartPieIconRegular as FileChartPieIconRegularDuotone, FileChartPieIconThin as FileChartPieIconThinDuotone } from "../static/duotone/f.js";
import { FileChartPieIconLight as FileChartPieIconLightSharp, FileChartPieIconRegular as FileChartPieIconRegularSharp, FileChartPieIconSolid as FileChartPieIconSolidSharp, FileChartPieIconThin as FileChartPieIconThinSharp } from "../static/sharp/f.js";
import { FileChartPieIconLight as FileChartPieIconLightSharpDuotone, FileChartPieIconRegular as FileChartPieIconRegularSharpDuotone, FileChartPieIconSolid as FileChartPieIconSolidSharpDuotone, FileChartPieIconThin as FileChartPieIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileChartPieIconLightClassic,
    "regular": FileChartPieIconRegularClassic,
    "solid": FileChartPieIconSolidClassic,
    "thin": FileChartPieIconThinClassic,
  },
  "duotone": {
    "default": FileChartPieIconDefaultDuotone,
    "light": FileChartPieIconLightDuotone,
    "regular": FileChartPieIconRegularDuotone,
    "thin": FileChartPieIconThinDuotone,
  },
  "sharp": {
    "light": FileChartPieIconLightSharp,
    "regular": FileChartPieIconRegularSharp,
    "solid": FileChartPieIconSolidSharp,
    "thin": FileChartPieIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileChartPieIconLightSharpDuotone,
    "regular": FileChartPieIconRegularSharpDuotone,
    "solid": FileChartPieIconSolidSharpDuotone,
    "thin": FileChartPieIconThinSharpDuotone,
  },
};

export const FileChartPieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

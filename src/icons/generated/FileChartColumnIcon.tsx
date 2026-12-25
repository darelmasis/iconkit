import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileChartColumnIconLight as FileChartColumnIconLightClassic, FileChartColumnIconRegular as FileChartColumnIconRegularClassic, FileChartColumnIconSolid as FileChartColumnIconSolidClassic, FileChartColumnIconThin as FileChartColumnIconThinClassic } from "../static/classic/f.js";
import { FileChartColumnIconDefault as FileChartColumnIconDefaultDuotone, FileChartColumnIconLight as FileChartColumnIconLightDuotone, FileChartColumnIconRegular as FileChartColumnIconRegularDuotone, FileChartColumnIconThin as FileChartColumnIconThinDuotone } from "../static/duotone/f.js";
import { FileChartColumnIconLight as FileChartColumnIconLightSharp, FileChartColumnIconRegular as FileChartColumnIconRegularSharp, FileChartColumnIconSolid as FileChartColumnIconSolidSharp, FileChartColumnIconThin as FileChartColumnIconThinSharp } from "../static/sharp/f.js";
import { FileChartColumnIconLight as FileChartColumnIconLightSharpDuotone, FileChartColumnIconRegular as FileChartColumnIconRegularSharpDuotone, FileChartColumnIconSolid as FileChartColumnIconSolidSharpDuotone, FileChartColumnIconThin as FileChartColumnIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileChartColumnIconLightClassic,
    "regular": FileChartColumnIconRegularClassic,
    "solid": FileChartColumnIconSolidClassic,
    "thin": FileChartColumnIconThinClassic,
  },
  "duotone": {
    "default": FileChartColumnIconDefaultDuotone,
    "light": FileChartColumnIconLightDuotone,
    "regular": FileChartColumnIconRegularDuotone,
    "thin": FileChartColumnIconThinDuotone,
  },
  "sharp": {
    "light": FileChartColumnIconLightSharp,
    "regular": FileChartColumnIconRegularSharp,
    "solid": FileChartColumnIconSolidSharp,
    "thin": FileChartColumnIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileChartColumnIconLightSharpDuotone,
    "regular": FileChartColumnIconRegularSharpDuotone,
    "solid": FileChartColumnIconSolidSharpDuotone,
    "thin": FileChartColumnIconThinSharpDuotone,
  },
};

export const FileChartColumnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

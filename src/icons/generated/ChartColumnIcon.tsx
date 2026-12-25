import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartColumnIconLight as ChartColumnIconLightClassic, ChartColumnIconRegular as ChartColumnIconRegularClassic, ChartColumnIconSolid as ChartColumnIconSolidClassic, ChartColumnIconThin as ChartColumnIconThinClassic } from "../static/classic/c.js";
import { ChartColumnIconDefault as ChartColumnIconDefaultDuotone, ChartColumnIconLight as ChartColumnIconLightDuotone, ChartColumnIconRegular as ChartColumnIconRegularDuotone, ChartColumnIconThin as ChartColumnIconThinDuotone } from "../static/duotone/c.js";
import { ChartColumnIconLight as ChartColumnIconLightSharp, ChartColumnIconRegular as ChartColumnIconRegularSharp, ChartColumnIconSolid as ChartColumnIconSolidSharp, ChartColumnIconThin as ChartColumnIconThinSharp } from "../static/sharp/c.js";
import { ChartColumnIconLight as ChartColumnIconLightSharpDuotone, ChartColumnIconRegular as ChartColumnIconRegularSharpDuotone, ChartColumnIconSolid as ChartColumnIconSolidSharpDuotone, ChartColumnIconThin as ChartColumnIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartColumnIconLightClassic,
    "regular": ChartColumnIconRegularClassic,
    "solid": ChartColumnIconSolidClassic,
    "thin": ChartColumnIconThinClassic,
  },
  "duotone": {
    "default": ChartColumnIconDefaultDuotone,
    "light": ChartColumnIconLightDuotone,
    "regular": ChartColumnIconRegularDuotone,
    "thin": ChartColumnIconThinDuotone,
  },
  "sharp": {
    "light": ChartColumnIconLightSharp,
    "regular": ChartColumnIconRegularSharp,
    "solid": ChartColumnIconSolidSharp,
    "thin": ChartColumnIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartColumnIconLightSharpDuotone,
    "regular": ChartColumnIconRegularSharpDuotone,
    "solid": ChartColumnIconSolidSharpDuotone,
    "thin": ChartColumnIconThinSharpDuotone,
  },
};

export const ChartColumnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

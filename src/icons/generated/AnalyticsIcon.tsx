import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AnalyticsIconLight as AnalyticsIconLightClassic, AnalyticsIconRegular as AnalyticsIconRegularClassic, AnalyticsIconSolid as AnalyticsIconSolidClassic, AnalyticsIconThin as AnalyticsIconThinClassic } from "../static/classic/a.js";
import { AnalyticsIconDefault as AnalyticsIconDefaultDuotone, AnalyticsIconLight as AnalyticsIconLightDuotone, AnalyticsIconRegular as AnalyticsIconRegularDuotone, AnalyticsIconThin as AnalyticsIconThinDuotone } from "../static/duotone/a.js";
import { AnalyticsIconLight as AnalyticsIconLightSharp, AnalyticsIconRegular as AnalyticsIconRegularSharp, AnalyticsIconSolid as AnalyticsIconSolidSharp, AnalyticsIconThin as AnalyticsIconThinSharp } from "../static/sharp/a.js";
import { AnalyticsIconLight as AnalyticsIconLightSharpDuotone, AnalyticsIconRegular as AnalyticsIconRegularSharpDuotone, AnalyticsIconSolid as AnalyticsIconSolidSharpDuotone, AnalyticsIconThin as AnalyticsIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AnalyticsIconLightClassic,
    "regular": AnalyticsIconRegularClassic,
    "solid": AnalyticsIconSolidClassic,
    "thin": AnalyticsIconThinClassic,
  },
  "duotone": {
    "default": AnalyticsIconDefaultDuotone,
    "light": AnalyticsIconLightDuotone,
    "regular": AnalyticsIconRegularDuotone,
    "thin": AnalyticsIconThinDuotone,
  },
  "sharp": {
    "light": AnalyticsIconLightSharp,
    "regular": AnalyticsIconRegularSharp,
    "solid": AnalyticsIconSolidSharp,
    "thin": AnalyticsIconThinSharp,
  },
  "sharp-duotone": {
    "light": AnalyticsIconLightSharpDuotone,
    "regular": AnalyticsIconRegularSharpDuotone,
    "solid": AnalyticsIconSolidSharpDuotone,
    "thin": AnalyticsIconThinSharpDuotone,
  },
};

export const AnalyticsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

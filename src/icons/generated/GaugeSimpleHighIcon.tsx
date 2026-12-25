import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GaugeSimpleHighIconLight as GaugeSimpleHighIconLightClassic, GaugeSimpleHighIconRegular as GaugeSimpleHighIconRegularClassic, GaugeSimpleHighIconSolid as GaugeSimpleHighIconSolidClassic, GaugeSimpleHighIconThin as GaugeSimpleHighIconThinClassic } from "../static/classic/g.js";
import { GaugeSimpleHighIconDefault as GaugeSimpleHighIconDefaultDuotone, GaugeSimpleHighIconLight as GaugeSimpleHighIconLightDuotone, GaugeSimpleHighIconRegular as GaugeSimpleHighIconRegularDuotone, GaugeSimpleHighIconThin as GaugeSimpleHighIconThinDuotone } from "../static/duotone/g.js";
import { GaugeSimpleHighIconLight as GaugeSimpleHighIconLightSharp, GaugeSimpleHighIconRegular as GaugeSimpleHighIconRegularSharp, GaugeSimpleHighIconSolid as GaugeSimpleHighIconSolidSharp, GaugeSimpleHighIconThin as GaugeSimpleHighIconThinSharp } from "../static/sharp/g.js";
import { GaugeSimpleHighIconLight as GaugeSimpleHighIconLightSharpDuotone, GaugeSimpleHighIconRegular as GaugeSimpleHighIconRegularSharpDuotone, GaugeSimpleHighIconSolid as GaugeSimpleHighIconSolidSharpDuotone, GaugeSimpleHighIconThin as GaugeSimpleHighIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GaugeSimpleHighIconLightClassic,
    "regular": GaugeSimpleHighIconRegularClassic,
    "solid": GaugeSimpleHighIconSolidClassic,
    "thin": GaugeSimpleHighIconThinClassic,
  },
  "duotone": {
    "default": GaugeSimpleHighIconDefaultDuotone,
    "light": GaugeSimpleHighIconLightDuotone,
    "regular": GaugeSimpleHighIconRegularDuotone,
    "thin": GaugeSimpleHighIconThinDuotone,
  },
  "sharp": {
    "light": GaugeSimpleHighIconLightSharp,
    "regular": GaugeSimpleHighIconRegularSharp,
    "solid": GaugeSimpleHighIconSolidSharp,
    "thin": GaugeSimpleHighIconThinSharp,
  },
  "sharp-duotone": {
    "light": GaugeSimpleHighIconLightSharpDuotone,
    "regular": GaugeSimpleHighIconRegularSharpDuotone,
    "solid": GaugeSimpleHighIconSolidSharpDuotone,
    "thin": GaugeSimpleHighIconThinSharpDuotone,
  },
};

export const GaugeSimpleHighIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

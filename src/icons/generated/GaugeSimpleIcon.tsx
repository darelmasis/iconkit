import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GaugeSimpleIconLight as GaugeSimpleIconLightClassic, GaugeSimpleIconRegular as GaugeSimpleIconRegularClassic, GaugeSimpleIconSolid as GaugeSimpleIconSolidClassic, GaugeSimpleIconThin as GaugeSimpleIconThinClassic } from "../static/classic/g.js";
import { GaugeSimpleIconDefault as GaugeSimpleIconDefaultDuotone, GaugeSimpleIconLight as GaugeSimpleIconLightDuotone, GaugeSimpleIconRegular as GaugeSimpleIconRegularDuotone, GaugeSimpleIconThin as GaugeSimpleIconThinDuotone } from "../static/duotone/g.js";
import { GaugeSimpleIconLight as GaugeSimpleIconLightSharp, GaugeSimpleIconRegular as GaugeSimpleIconRegularSharp, GaugeSimpleIconSolid as GaugeSimpleIconSolidSharp, GaugeSimpleIconThin as GaugeSimpleIconThinSharp } from "../static/sharp/g.js";
import { GaugeSimpleIconLight as GaugeSimpleIconLightSharpDuotone, GaugeSimpleIconRegular as GaugeSimpleIconRegularSharpDuotone, GaugeSimpleIconSolid as GaugeSimpleIconSolidSharpDuotone, GaugeSimpleIconThin as GaugeSimpleIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GaugeSimpleIconLightClassic,
    "regular": GaugeSimpleIconRegularClassic,
    "solid": GaugeSimpleIconSolidClassic,
    "thin": GaugeSimpleIconThinClassic,
  },
  "duotone": {
    "default": GaugeSimpleIconDefaultDuotone,
    "light": GaugeSimpleIconLightDuotone,
    "regular": GaugeSimpleIconRegularDuotone,
    "thin": GaugeSimpleIconThinDuotone,
  },
  "sharp": {
    "light": GaugeSimpleIconLightSharp,
    "regular": GaugeSimpleIconRegularSharp,
    "solid": GaugeSimpleIconSolidSharp,
    "thin": GaugeSimpleIconThinSharp,
  },
  "sharp-duotone": {
    "light": GaugeSimpleIconLightSharpDuotone,
    "regular": GaugeSimpleIconRegularSharpDuotone,
    "solid": GaugeSimpleIconSolidSharpDuotone,
    "thin": GaugeSimpleIconThinSharpDuotone,
  },
};

export const GaugeSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GaugeSimpleMaxIconLight as GaugeSimpleMaxIconLightClassic, GaugeSimpleMaxIconRegular as GaugeSimpleMaxIconRegularClassic, GaugeSimpleMaxIconSolid as GaugeSimpleMaxIconSolidClassic, GaugeSimpleMaxIconThin as GaugeSimpleMaxIconThinClassic } from "../static/classic/g.js";
import { GaugeSimpleMaxIconDefault as GaugeSimpleMaxIconDefaultDuotone, GaugeSimpleMaxIconLight as GaugeSimpleMaxIconLightDuotone, GaugeSimpleMaxIconRegular as GaugeSimpleMaxIconRegularDuotone, GaugeSimpleMaxIconThin as GaugeSimpleMaxIconThinDuotone } from "../static/duotone/g.js";
import { GaugeSimpleMaxIconLight as GaugeSimpleMaxIconLightSharp, GaugeSimpleMaxIconRegular as GaugeSimpleMaxIconRegularSharp, GaugeSimpleMaxIconSolid as GaugeSimpleMaxIconSolidSharp, GaugeSimpleMaxIconThin as GaugeSimpleMaxIconThinSharp } from "../static/sharp/g.js";
import { GaugeSimpleMaxIconLight as GaugeSimpleMaxIconLightSharpDuotone, GaugeSimpleMaxIconRegular as GaugeSimpleMaxIconRegularSharpDuotone, GaugeSimpleMaxIconSolid as GaugeSimpleMaxIconSolidSharpDuotone, GaugeSimpleMaxIconThin as GaugeSimpleMaxIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GaugeSimpleMaxIconLightClassic,
    "regular": GaugeSimpleMaxIconRegularClassic,
    "solid": GaugeSimpleMaxIconSolidClassic,
    "thin": GaugeSimpleMaxIconThinClassic,
  },
  "duotone": {
    "default": GaugeSimpleMaxIconDefaultDuotone,
    "light": GaugeSimpleMaxIconLightDuotone,
    "regular": GaugeSimpleMaxIconRegularDuotone,
    "thin": GaugeSimpleMaxIconThinDuotone,
  },
  "sharp": {
    "light": GaugeSimpleMaxIconLightSharp,
    "regular": GaugeSimpleMaxIconRegularSharp,
    "solid": GaugeSimpleMaxIconSolidSharp,
    "thin": GaugeSimpleMaxIconThinSharp,
  },
  "sharp-duotone": {
    "light": GaugeSimpleMaxIconLightSharpDuotone,
    "regular": GaugeSimpleMaxIconRegularSharpDuotone,
    "solid": GaugeSimpleMaxIconSolidSharpDuotone,
    "thin": GaugeSimpleMaxIconThinSharpDuotone,
  },
};

export const GaugeSimpleMaxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GaugeSimpleLowIconLight as GaugeSimpleLowIconLightClassic, GaugeSimpleLowIconRegular as GaugeSimpleLowIconRegularClassic, GaugeSimpleLowIconSolid as GaugeSimpleLowIconSolidClassic, GaugeSimpleLowIconThin as GaugeSimpleLowIconThinClassic } from "../static/classic/g.js";
import { GaugeSimpleLowIconDefault as GaugeSimpleLowIconDefaultDuotone, GaugeSimpleLowIconLight as GaugeSimpleLowIconLightDuotone, GaugeSimpleLowIconRegular as GaugeSimpleLowIconRegularDuotone, GaugeSimpleLowIconThin as GaugeSimpleLowIconThinDuotone } from "../static/duotone/g.js";
import { GaugeSimpleLowIconLight as GaugeSimpleLowIconLightSharp, GaugeSimpleLowIconRegular as GaugeSimpleLowIconRegularSharp, GaugeSimpleLowIconSolid as GaugeSimpleLowIconSolidSharp, GaugeSimpleLowIconThin as GaugeSimpleLowIconThinSharp } from "../static/sharp/g.js";
import { GaugeSimpleLowIconLight as GaugeSimpleLowIconLightSharpDuotone, GaugeSimpleLowIconRegular as GaugeSimpleLowIconRegularSharpDuotone, GaugeSimpleLowIconSolid as GaugeSimpleLowIconSolidSharpDuotone, GaugeSimpleLowIconThin as GaugeSimpleLowIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GaugeSimpleLowIconLightClassic,
    "regular": GaugeSimpleLowIconRegularClassic,
    "solid": GaugeSimpleLowIconSolidClassic,
    "thin": GaugeSimpleLowIconThinClassic,
  },
  "duotone": {
    "default": GaugeSimpleLowIconDefaultDuotone,
    "light": GaugeSimpleLowIconLightDuotone,
    "regular": GaugeSimpleLowIconRegularDuotone,
    "thin": GaugeSimpleLowIconThinDuotone,
  },
  "sharp": {
    "light": GaugeSimpleLowIconLightSharp,
    "regular": GaugeSimpleLowIconRegularSharp,
    "solid": GaugeSimpleLowIconSolidSharp,
    "thin": GaugeSimpleLowIconThinSharp,
  },
  "sharp-duotone": {
    "light": GaugeSimpleLowIconLightSharpDuotone,
    "regular": GaugeSimpleLowIconRegularSharpDuotone,
    "solid": GaugeSimpleLowIconSolidSharpDuotone,
    "thin": GaugeSimpleLowIconThinSharpDuotone,
  },
};

export const GaugeSimpleLowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

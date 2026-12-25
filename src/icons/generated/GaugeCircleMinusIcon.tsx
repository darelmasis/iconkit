import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GaugeCircleMinusIconLight as GaugeCircleMinusIconLightClassic, GaugeCircleMinusIconRegular as GaugeCircleMinusIconRegularClassic, GaugeCircleMinusIconSolid as GaugeCircleMinusIconSolidClassic, GaugeCircleMinusIconThin as GaugeCircleMinusIconThinClassic } from "../static/classic/g.js";
import { GaugeCircleMinusIconDefault as GaugeCircleMinusIconDefaultDuotone, GaugeCircleMinusIconLight as GaugeCircleMinusIconLightDuotone, GaugeCircleMinusIconRegular as GaugeCircleMinusIconRegularDuotone, GaugeCircleMinusIconThin as GaugeCircleMinusIconThinDuotone } from "../static/duotone/g.js";
import { GaugeCircleMinusIconLight as GaugeCircleMinusIconLightSharp, GaugeCircleMinusIconRegular as GaugeCircleMinusIconRegularSharp, GaugeCircleMinusIconSolid as GaugeCircleMinusIconSolidSharp, GaugeCircleMinusIconThin as GaugeCircleMinusIconThinSharp } from "../static/sharp/g.js";
import { GaugeCircleMinusIconLight as GaugeCircleMinusIconLightSharpDuotone, GaugeCircleMinusIconRegular as GaugeCircleMinusIconRegularSharpDuotone, GaugeCircleMinusIconSolid as GaugeCircleMinusIconSolidSharpDuotone, GaugeCircleMinusIconThin as GaugeCircleMinusIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GaugeCircleMinusIconLightClassic,
    "regular": GaugeCircleMinusIconRegularClassic,
    "solid": GaugeCircleMinusIconSolidClassic,
    "thin": GaugeCircleMinusIconThinClassic,
  },
  "duotone": {
    "default": GaugeCircleMinusIconDefaultDuotone,
    "light": GaugeCircleMinusIconLightDuotone,
    "regular": GaugeCircleMinusIconRegularDuotone,
    "thin": GaugeCircleMinusIconThinDuotone,
  },
  "sharp": {
    "light": GaugeCircleMinusIconLightSharp,
    "regular": GaugeCircleMinusIconRegularSharp,
    "solid": GaugeCircleMinusIconSolidSharp,
    "thin": GaugeCircleMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": GaugeCircleMinusIconLightSharpDuotone,
    "regular": GaugeCircleMinusIconRegularSharpDuotone,
    "solid": GaugeCircleMinusIconSolidSharpDuotone,
    "thin": GaugeCircleMinusIconThinSharpDuotone,
  },
};

export const GaugeCircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

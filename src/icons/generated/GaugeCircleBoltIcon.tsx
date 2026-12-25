import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GaugeCircleBoltIconLight as GaugeCircleBoltIconLightClassic, GaugeCircleBoltIconRegular as GaugeCircleBoltIconRegularClassic, GaugeCircleBoltIconSolid as GaugeCircleBoltIconSolidClassic, GaugeCircleBoltIconThin as GaugeCircleBoltIconThinClassic } from "../static/classic/g.js";
import { GaugeCircleBoltIconDefault as GaugeCircleBoltIconDefaultDuotone, GaugeCircleBoltIconLight as GaugeCircleBoltIconLightDuotone, GaugeCircleBoltIconRegular as GaugeCircleBoltIconRegularDuotone, GaugeCircleBoltIconThin as GaugeCircleBoltIconThinDuotone } from "../static/duotone/g.js";
import { GaugeCircleBoltIconLight as GaugeCircleBoltIconLightSharp, GaugeCircleBoltIconRegular as GaugeCircleBoltIconRegularSharp, GaugeCircleBoltIconSolid as GaugeCircleBoltIconSolidSharp, GaugeCircleBoltIconThin as GaugeCircleBoltIconThinSharp } from "../static/sharp/g.js";
import { GaugeCircleBoltIconLight as GaugeCircleBoltIconLightSharpDuotone, GaugeCircleBoltIconRegular as GaugeCircleBoltIconRegularSharpDuotone, GaugeCircleBoltIconSolid as GaugeCircleBoltIconSolidSharpDuotone, GaugeCircleBoltIconThin as GaugeCircleBoltIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GaugeCircleBoltIconLightClassic,
    "regular": GaugeCircleBoltIconRegularClassic,
    "solid": GaugeCircleBoltIconSolidClassic,
    "thin": GaugeCircleBoltIconThinClassic,
  },
  "duotone": {
    "default": GaugeCircleBoltIconDefaultDuotone,
    "light": GaugeCircleBoltIconLightDuotone,
    "regular": GaugeCircleBoltIconRegularDuotone,
    "thin": GaugeCircleBoltIconThinDuotone,
  },
  "sharp": {
    "light": GaugeCircleBoltIconLightSharp,
    "regular": GaugeCircleBoltIconRegularSharp,
    "solid": GaugeCircleBoltIconSolidSharp,
    "thin": GaugeCircleBoltIconThinSharp,
  },
  "sharp-duotone": {
    "light": GaugeCircleBoltIconLightSharpDuotone,
    "regular": GaugeCircleBoltIconRegularSharpDuotone,
    "solid": GaugeCircleBoltIconSolidSharpDuotone,
    "thin": GaugeCircleBoltIconThinSharpDuotone,
  },
};

export const GaugeCircleBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

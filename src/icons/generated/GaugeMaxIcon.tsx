import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GaugeMaxIconLight as GaugeMaxIconLightClassic, GaugeMaxIconRegular as GaugeMaxIconRegularClassic, GaugeMaxIconSolid as GaugeMaxIconSolidClassic, GaugeMaxIconThin as GaugeMaxIconThinClassic } from "../static/classic/g.js";
import { GaugeMaxIconDefault as GaugeMaxIconDefaultDuotone, GaugeMaxIconLight as GaugeMaxIconLightDuotone, GaugeMaxIconRegular as GaugeMaxIconRegularDuotone, GaugeMaxIconThin as GaugeMaxIconThinDuotone } from "../static/duotone/g.js";
import { GaugeMaxIconLight as GaugeMaxIconLightSharp, GaugeMaxIconRegular as GaugeMaxIconRegularSharp, GaugeMaxIconSolid as GaugeMaxIconSolidSharp, GaugeMaxIconThin as GaugeMaxIconThinSharp } from "../static/sharp/g.js";
import { GaugeMaxIconLight as GaugeMaxIconLightSharpDuotone, GaugeMaxIconRegular as GaugeMaxIconRegularSharpDuotone, GaugeMaxIconSolid as GaugeMaxIconSolidSharpDuotone, GaugeMaxIconThin as GaugeMaxIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GaugeMaxIconLightClassic,
    "regular": GaugeMaxIconRegularClassic,
    "solid": GaugeMaxIconSolidClassic,
    "thin": GaugeMaxIconThinClassic,
  },
  "duotone": {
    "default": GaugeMaxIconDefaultDuotone,
    "light": GaugeMaxIconLightDuotone,
    "regular": GaugeMaxIconRegularDuotone,
    "thin": GaugeMaxIconThinDuotone,
  },
  "sharp": {
    "light": GaugeMaxIconLightSharp,
    "regular": GaugeMaxIconRegularSharp,
    "solid": GaugeMaxIconSolidSharp,
    "thin": GaugeMaxIconThinSharp,
  },
  "sharp-duotone": {
    "light": GaugeMaxIconLightSharpDuotone,
    "regular": GaugeMaxIconRegularSharpDuotone,
    "solid": GaugeMaxIconSolidSharpDuotone,
    "thin": GaugeMaxIconThinSharpDuotone,
  },
};

export const GaugeMaxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

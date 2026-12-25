import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GaugeCirclePlusIconLight as GaugeCirclePlusIconLightClassic, GaugeCirclePlusIconRegular as GaugeCirclePlusIconRegularClassic, GaugeCirclePlusIconSolid as GaugeCirclePlusIconSolidClassic, GaugeCirclePlusIconThin as GaugeCirclePlusIconThinClassic } from "../static/classic/g.js";
import { GaugeCirclePlusIconDefault as GaugeCirclePlusIconDefaultDuotone, GaugeCirclePlusIconLight as GaugeCirclePlusIconLightDuotone, GaugeCirclePlusIconRegular as GaugeCirclePlusIconRegularDuotone, GaugeCirclePlusIconThin as GaugeCirclePlusIconThinDuotone } from "../static/duotone/g.js";
import { GaugeCirclePlusIconLight as GaugeCirclePlusIconLightSharp, GaugeCirclePlusIconRegular as GaugeCirclePlusIconRegularSharp, GaugeCirclePlusIconSolid as GaugeCirclePlusIconSolidSharp, GaugeCirclePlusIconThin as GaugeCirclePlusIconThinSharp } from "../static/sharp/g.js";
import { GaugeCirclePlusIconLight as GaugeCirclePlusIconLightSharpDuotone, GaugeCirclePlusIconRegular as GaugeCirclePlusIconRegularSharpDuotone, GaugeCirclePlusIconSolid as GaugeCirclePlusIconSolidSharpDuotone, GaugeCirclePlusIconThin as GaugeCirclePlusIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GaugeCirclePlusIconLightClassic,
    "regular": GaugeCirclePlusIconRegularClassic,
    "solid": GaugeCirclePlusIconSolidClassic,
    "thin": GaugeCirclePlusIconThinClassic,
  },
  "duotone": {
    "default": GaugeCirclePlusIconDefaultDuotone,
    "light": GaugeCirclePlusIconLightDuotone,
    "regular": GaugeCirclePlusIconRegularDuotone,
    "thin": GaugeCirclePlusIconThinDuotone,
  },
  "sharp": {
    "light": GaugeCirclePlusIconLightSharp,
    "regular": GaugeCirclePlusIconRegularSharp,
    "solid": GaugeCirclePlusIconSolidSharp,
    "thin": GaugeCirclePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": GaugeCirclePlusIconLightSharpDuotone,
    "regular": GaugeCirclePlusIconRegularSharpDuotone,
    "solid": GaugeCirclePlusIconSolidSharpDuotone,
    "thin": GaugeCirclePlusIconThinSharpDuotone,
  },
};

export const GaugeCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

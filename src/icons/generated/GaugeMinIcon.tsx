import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GaugeMinIconLight as GaugeMinIconLightClassic, GaugeMinIconRegular as GaugeMinIconRegularClassic, GaugeMinIconSolid as GaugeMinIconSolidClassic, GaugeMinIconThin as GaugeMinIconThinClassic } from "../static/classic/g.js";
import { GaugeMinIconDefault as GaugeMinIconDefaultDuotone, GaugeMinIconLight as GaugeMinIconLightDuotone, GaugeMinIconRegular as GaugeMinIconRegularDuotone, GaugeMinIconThin as GaugeMinIconThinDuotone } from "../static/duotone/g.js";
import { GaugeMinIconLight as GaugeMinIconLightSharp, GaugeMinIconRegular as GaugeMinIconRegularSharp, GaugeMinIconSolid as GaugeMinIconSolidSharp, GaugeMinIconThin as GaugeMinIconThinSharp } from "../static/sharp/g.js";
import { GaugeMinIconLight as GaugeMinIconLightSharpDuotone, GaugeMinIconRegular as GaugeMinIconRegularSharpDuotone, GaugeMinIconSolid as GaugeMinIconSolidSharpDuotone, GaugeMinIconThin as GaugeMinIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GaugeMinIconLightClassic,
    "regular": GaugeMinIconRegularClassic,
    "solid": GaugeMinIconSolidClassic,
    "thin": GaugeMinIconThinClassic,
  },
  "duotone": {
    "default": GaugeMinIconDefaultDuotone,
    "light": GaugeMinIconLightDuotone,
    "regular": GaugeMinIconRegularDuotone,
    "thin": GaugeMinIconThinDuotone,
  },
  "sharp": {
    "light": GaugeMinIconLightSharp,
    "regular": GaugeMinIconRegularSharp,
    "solid": GaugeMinIconSolidSharp,
    "thin": GaugeMinIconThinSharp,
  },
  "sharp-duotone": {
    "light": GaugeMinIconLightSharpDuotone,
    "regular": GaugeMinIconRegularSharpDuotone,
    "solid": GaugeMinIconSolidSharpDuotone,
    "thin": GaugeMinIconThinSharpDuotone,
  },
};

export const GaugeMinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GaugeSimpleMinIconLight as GaugeSimpleMinIconLightClassic, GaugeSimpleMinIconRegular as GaugeSimpleMinIconRegularClassic, GaugeSimpleMinIconSolid as GaugeSimpleMinIconSolidClassic, GaugeSimpleMinIconThin as GaugeSimpleMinIconThinClassic } from "../static/classic/g.js";
import { GaugeSimpleMinIconDefault as GaugeSimpleMinIconDefaultDuotone, GaugeSimpleMinIconLight as GaugeSimpleMinIconLightDuotone, GaugeSimpleMinIconRegular as GaugeSimpleMinIconRegularDuotone, GaugeSimpleMinIconThin as GaugeSimpleMinIconThinDuotone } from "../static/duotone/g.js";
import { GaugeSimpleMinIconLight as GaugeSimpleMinIconLightSharp, GaugeSimpleMinIconRegular as GaugeSimpleMinIconRegularSharp, GaugeSimpleMinIconSolid as GaugeSimpleMinIconSolidSharp, GaugeSimpleMinIconThin as GaugeSimpleMinIconThinSharp } from "../static/sharp/g.js";
import { GaugeSimpleMinIconLight as GaugeSimpleMinIconLightSharpDuotone, GaugeSimpleMinIconRegular as GaugeSimpleMinIconRegularSharpDuotone, GaugeSimpleMinIconSolid as GaugeSimpleMinIconSolidSharpDuotone, GaugeSimpleMinIconThin as GaugeSimpleMinIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GaugeSimpleMinIconLightClassic,
    "regular": GaugeSimpleMinIconRegularClassic,
    "solid": GaugeSimpleMinIconSolidClassic,
    "thin": GaugeSimpleMinIconThinClassic,
  },
  "duotone": {
    "default": GaugeSimpleMinIconDefaultDuotone,
    "light": GaugeSimpleMinIconLightDuotone,
    "regular": GaugeSimpleMinIconRegularDuotone,
    "thin": GaugeSimpleMinIconThinDuotone,
  },
  "sharp": {
    "light": GaugeSimpleMinIconLightSharp,
    "regular": GaugeSimpleMinIconRegularSharp,
    "solid": GaugeSimpleMinIconSolidSharp,
    "thin": GaugeSimpleMinIconThinSharp,
  },
  "sharp-duotone": {
    "light": GaugeSimpleMinIconLightSharpDuotone,
    "regular": GaugeSimpleMinIconRegularSharpDuotone,
    "solid": GaugeSimpleMinIconSolidSharpDuotone,
    "thin": GaugeSimpleMinIconThinSharpDuotone,
  },
};

export const GaugeSimpleMinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TemperatureListIconLight as TemperatureListIconLightClassic, TemperatureListIconRegular as TemperatureListIconRegularClassic, TemperatureListIconSolid as TemperatureListIconSolidClassic, TemperatureListIconThin as TemperatureListIconThinClassic } from "../static/classic/t.js";
import { TemperatureListIconDefault as TemperatureListIconDefaultDuotone, TemperatureListIconLight as TemperatureListIconLightDuotone, TemperatureListIconRegular as TemperatureListIconRegularDuotone, TemperatureListIconThin as TemperatureListIconThinDuotone } from "../static/duotone/t.js";
import { TemperatureListIconLight as TemperatureListIconLightSharp, TemperatureListIconRegular as TemperatureListIconRegularSharp, TemperatureListIconSolid as TemperatureListIconSolidSharp, TemperatureListIconThin as TemperatureListIconThinSharp } from "../static/sharp/t.js";
import { TemperatureListIconLight as TemperatureListIconLightSharpDuotone, TemperatureListIconRegular as TemperatureListIconRegularSharpDuotone, TemperatureListIconSolid as TemperatureListIconSolidSharpDuotone, TemperatureListIconThin as TemperatureListIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TemperatureListIconLightClassic,
    "regular": TemperatureListIconRegularClassic,
    "solid": TemperatureListIconSolidClassic,
    "thin": TemperatureListIconThinClassic,
  },
  "duotone": {
    "default": TemperatureListIconDefaultDuotone,
    "light": TemperatureListIconLightDuotone,
    "regular": TemperatureListIconRegularDuotone,
    "thin": TemperatureListIconThinDuotone,
  },
  "sharp": {
    "light": TemperatureListIconLightSharp,
    "regular": TemperatureListIconRegularSharp,
    "solid": TemperatureListIconSolidSharp,
    "thin": TemperatureListIconThinSharp,
  },
  "sharp-duotone": {
    "light": TemperatureListIconLightSharpDuotone,
    "regular": TemperatureListIconRegularSharpDuotone,
    "solid": TemperatureListIconSolidSharpDuotone,
    "thin": TemperatureListIconThinSharpDuotone,
  },
};

export const TemperatureListIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

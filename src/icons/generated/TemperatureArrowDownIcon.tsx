import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TemperatureArrowDownIconLight as TemperatureArrowDownIconLightClassic, TemperatureArrowDownIconRegular as TemperatureArrowDownIconRegularClassic, TemperatureArrowDownIconSolid as TemperatureArrowDownIconSolidClassic, TemperatureArrowDownIconThin as TemperatureArrowDownIconThinClassic } from "../static/classic/t.js";
import { TemperatureArrowDownIconDefault as TemperatureArrowDownIconDefaultDuotone, TemperatureArrowDownIconLight as TemperatureArrowDownIconLightDuotone, TemperatureArrowDownIconRegular as TemperatureArrowDownIconRegularDuotone, TemperatureArrowDownIconThin as TemperatureArrowDownIconThinDuotone } from "../static/duotone/t.js";
import { TemperatureArrowDownIconLight as TemperatureArrowDownIconLightSharp, TemperatureArrowDownIconRegular as TemperatureArrowDownIconRegularSharp, TemperatureArrowDownIconSolid as TemperatureArrowDownIconSolidSharp, TemperatureArrowDownIconThin as TemperatureArrowDownIconThinSharp } from "../static/sharp/t.js";
import { TemperatureArrowDownIconLight as TemperatureArrowDownIconLightSharpDuotone, TemperatureArrowDownIconRegular as TemperatureArrowDownIconRegularSharpDuotone, TemperatureArrowDownIconSolid as TemperatureArrowDownIconSolidSharpDuotone, TemperatureArrowDownIconThin as TemperatureArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TemperatureArrowDownIconLightClassic,
    "regular": TemperatureArrowDownIconRegularClassic,
    "solid": TemperatureArrowDownIconSolidClassic,
    "thin": TemperatureArrowDownIconThinClassic,
  },
  "duotone": {
    "default": TemperatureArrowDownIconDefaultDuotone,
    "light": TemperatureArrowDownIconLightDuotone,
    "regular": TemperatureArrowDownIconRegularDuotone,
    "thin": TemperatureArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": TemperatureArrowDownIconLightSharp,
    "regular": TemperatureArrowDownIconRegularSharp,
    "solid": TemperatureArrowDownIconSolidSharp,
    "thin": TemperatureArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": TemperatureArrowDownIconLightSharpDuotone,
    "regular": TemperatureArrowDownIconRegularSharpDuotone,
    "solid": TemperatureArrowDownIconSolidSharpDuotone,
    "thin": TemperatureArrowDownIconThinSharpDuotone,
  },
};

export const TemperatureArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

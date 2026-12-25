import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TemperatureArrowUpIconLight as TemperatureArrowUpIconLightClassic, TemperatureArrowUpIconRegular as TemperatureArrowUpIconRegularClassic, TemperatureArrowUpIconSolid as TemperatureArrowUpIconSolidClassic, TemperatureArrowUpIconThin as TemperatureArrowUpIconThinClassic } from "../static/classic/t.js";
import { TemperatureArrowUpIconDefault as TemperatureArrowUpIconDefaultDuotone, TemperatureArrowUpIconLight as TemperatureArrowUpIconLightDuotone, TemperatureArrowUpIconRegular as TemperatureArrowUpIconRegularDuotone, TemperatureArrowUpIconThin as TemperatureArrowUpIconThinDuotone } from "../static/duotone/t.js";
import { TemperatureArrowUpIconLight as TemperatureArrowUpIconLightSharp, TemperatureArrowUpIconRegular as TemperatureArrowUpIconRegularSharp, TemperatureArrowUpIconSolid as TemperatureArrowUpIconSolidSharp, TemperatureArrowUpIconThin as TemperatureArrowUpIconThinSharp } from "../static/sharp/t.js";
import { TemperatureArrowUpIconLight as TemperatureArrowUpIconLightSharpDuotone, TemperatureArrowUpIconRegular as TemperatureArrowUpIconRegularSharpDuotone, TemperatureArrowUpIconSolid as TemperatureArrowUpIconSolidSharpDuotone, TemperatureArrowUpIconThin as TemperatureArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TemperatureArrowUpIconLightClassic,
    "regular": TemperatureArrowUpIconRegularClassic,
    "solid": TemperatureArrowUpIconSolidClassic,
    "thin": TemperatureArrowUpIconThinClassic,
  },
  "duotone": {
    "default": TemperatureArrowUpIconDefaultDuotone,
    "light": TemperatureArrowUpIconLightDuotone,
    "regular": TemperatureArrowUpIconRegularDuotone,
    "thin": TemperatureArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": TemperatureArrowUpIconLightSharp,
    "regular": TemperatureArrowUpIconRegularSharp,
    "solid": TemperatureArrowUpIconSolidSharp,
    "thin": TemperatureArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": TemperatureArrowUpIconLightSharpDuotone,
    "regular": TemperatureArrowUpIconRegularSharpDuotone,
    "solid": TemperatureArrowUpIconSolidSharpDuotone,
    "thin": TemperatureArrowUpIconThinSharpDuotone,
  },
};

export const TemperatureArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

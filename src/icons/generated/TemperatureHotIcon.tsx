import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TemperatureHotIconLight as TemperatureHotIconLightClassic, TemperatureHotIconRegular as TemperatureHotIconRegularClassic, TemperatureHotIconSolid as TemperatureHotIconSolidClassic, TemperatureHotIconThin as TemperatureHotIconThinClassic } from "../static/classic/t.js";
import { TemperatureHotIconDefault as TemperatureHotIconDefaultDuotone, TemperatureHotIconLight as TemperatureHotIconLightDuotone, TemperatureHotIconRegular as TemperatureHotIconRegularDuotone, TemperatureHotIconThin as TemperatureHotIconThinDuotone } from "../static/duotone/t.js";
import { TemperatureHotIconLight as TemperatureHotIconLightSharp, TemperatureHotIconRegular as TemperatureHotIconRegularSharp, TemperatureHotIconSolid as TemperatureHotIconSolidSharp, TemperatureHotIconThin as TemperatureHotIconThinSharp } from "../static/sharp/t.js";
import { TemperatureHotIconLight as TemperatureHotIconLightSharpDuotone, TemperatureHotIconRegular as TemperatureHotIconRegularSharpDuotone, TemperatureHotIconSolid as TemperatureHotIconSolidSharpDuotone, TemperatureHotIconThin as TemperatureHotIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TemperatureHotIconLightClassic,
    "regular": TemperatureHotIconRegularClassic,
    "solid": TemperatureHotIconSolidClassic,
    "thin": TemperatureHotIconThinClassic,
  },
  "duotone": {
    "default": TemperatureHotIconDefaultDuotone,
    "light": TemperatureHotIconLightDuotone,
    "regular": TemperatureHotIconRegularDuotone,
    "thin": TemperatureHotIconThinDuotone,
  },
  "sharp": {
    "light": TemperatureHotIconLightSharp,
    "regular": TemperatureHotIconRegularSharp,
    "solid": TemperatureHotIconSolidSharp,
    "thin": TemperatureHotIconThinSharp,
  },
  "sharp-duotone": {
    "light": TemperatureHotIconLightSharpDuotone,
    "regular": TemperatureHotIconRegularSharpDuotone,
    "solid": TemperatureHotIconSolidSharpDuotone,
    "thin": TemperatureHotIconThinSharpDuotone,
  },
};

export const TemperatureHotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

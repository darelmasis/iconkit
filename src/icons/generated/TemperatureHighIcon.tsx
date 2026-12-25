import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TemperatureHighIconLight as TemperatureHighIconLightClassic, TemperatureHighIconRegular as TemperatureHighIconRegularClassic, TemperatureHighIconSolid as TemperatureHighIconSolidClassic, TemperatureHighIconThin as TemperatureHighIconThinClassic } from "../static/classic/t.js";
import { TemperatureHighIconDefault as TemperatureHighIconDefaultDuotone, TemperatureHighIconLight as TemperatureHighIconLightDuotone, TemperatureHighIconRegular as TemperatureHighIconRegularDuotone, TemperatureHighIconThin as TemperatureHighIconThinDuotone } from "../static/duotone/t.js";
import { TemperatureHighIconLight as TemperatureHighIconLightSharp, TemperatureHighIconRegular as TemperatureHighIconRegularSharp, TemperatureHighIconSolid as TemperatureHighIconSolidSharp, TemperatureHighIconThin as TemperatureHighIconThinSharp } from "../static/sharp/t.js";
import { TemperatureHighIconLight as TemperatureHighIconLightSharpDuotone, TemperatureHighIconRegular as TemperatureHighIconRegularSharpDuotone, TemperatureHighIconSolid as TemperatureHighIconSolidSharpDuotone, TemperatureHighIconThin as TemperatureHighIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TemperatureHighIconLightClassic,
    "regular": TemperatureHighIconRegularClassic,
    "solid": TemperatureHighIconSolidClassic,
    "thin": TemperatureHighIconThinClassic,
  },
  "duotone": {
    "default": TemperatureHighIconDefaultDuotone,
    "light": TemperatureHighIconLightDuotone,
    "regular": TemperatureHighIconRegularDuotone,
    "thin": TemperatureHighIconThinDuotone,
  },
  "sharp": {
    "light": TemperatureHighIconLightSharp,
    "regular": TemperatureHighIconRegularSharp,
    "solid": TemperatureHighIconSolidSharp,
    "thin": TemperatureHighIconThinSharp,
  },
  "sharp-duotone": {
    "light": TemperatureHighIconLightSharpDuotone,
    "regular": TemperatureHighIconRegularSharpDuotone,
    "solid": TemperatureHighIconSolidSharpDuotone,
    "thin": TemperatureHighIconThinSharpDuotone,
  },
};

export const TemperatureHighIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TemperatureLowIconLight as TemperatureLowIconLightClassic, TemperatureLowIconRegular as TemperatureLowIconRegularClassic, TemperatureLowIconSolid as TemperatureLowIconSolidClassic, TemperatureLowIconThin as TemperatureLowIconThinClassic } from "../static/classic/t.js";
import { TemperatureLowIconDefault as TemperatureLowIconDefaultDuotone, TemperatureLowIconLight as TemperatureLowIconLightDuotone, TemperatureLowIconRegular as TemperatureLowIconRegularDuotone, TemperatureLowIconThin as TemperatureLowIconThinDuotone } from "../static/duotone/t.js";
import { TemperatureLowIconLight as TemperatureLowIconLightSharp, TemperatureLowIconRegular as TemperatureLowIconRegularSharp, TemperatureLowIconSolid as TemperatureLowIconSolidSharp, TemperatureLowIconThin as TemperatureLowIconThinSharp } from "../static/sharp/t.js";
import { TemperatureLowIconLight as TemperatureLowIconLightSharpDuotone, TemperatureLowIconRegular as TemperatureLowIconRegularSharpDuotone, TemperatureLowIconSolid as TemperatureLowIconSolidSharpDuotone, TemperatureLowIconThin as TemperatureLowIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TemperatureLowIconLightClassic,
    "regular": TemperatureLowIconRegularClassic,
    "solid": TemperatureLowIconSolidClassic,
    "thin": TemperatureLowIconThinClassic,
  },
  "duotone": {
    "default": TemperatureLowIconDefaultDuotone,
    "light": TemperatureLowIconLightDuotone,
    "regular": TemperatureLowIconRegularDuotone,
    "thin": TemperatureLowIconThinDuotone,
  },
  "sharp": {
    "light": TemperatureLowIconLightSharp,
    "regular": TemperatureLowIconRegularSharp,
    "solid": TemperatureLowIconSolidSharp,
    "thin": TemperatureLowIconThinSharp,
  },
  "sharp-duotone": {
    "light": TemperatureLowIconLightSharpDuotone,
    "regular": TemperatureLowIconRegularSharpDuotone,
    "solid": TemperatureLowIconSolidSharpDuotone,
    "thin": TemperatureLowIconThinSharpDuotone,
  },
};

export const TemperatureLowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SensorFireIconLight as SensorFireIconLightClassic, SensorFireIconRegular as SensorFireIconRegularClassic, SensorFireIconSolid as SensorFireIconSolidClassic, SensorFireIconThin as SensorFireIconThinClassic } from "../static/classic/s.js";
import { SensorFireIconDefault as SensorFireIconDefaultDuotone, SensorFireIconLight as SensorFireIconLightDuotone, SensorFireIconRegular as SensorFireIconRegularDuotone, SensorFireIconThin as SensorFireIconThinDuotone } from "../static/duotone/s.js";
import { SensorFireIconLight as SensorFireIconLightSharp, SensorFireIconRegular as SensorFireIconRegularSharp, SensorFireIconSolid as SensorFireIconSolidSharp, SensorFireIconThin as SensorFireIconThinSharp } from "../static/sharp/s.js";
import { SensorFireIconLight as SensorFireIconLightSharpDuotone, SensorFireIconRegular as SensorFireIconRegularSharpDuotone, SensorFireIconSolid as SensorFireIconSolidSharpDuotone, SensorFireIconThin as SensorFireIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SensorFireIconLightClassic,
    "regular": SensorFireIconRegularClassic,
    "solid": SensorFireIconSolidClassic,
    "thin": SensorFireIconThinClassic,
  },
  "duotone": {
    "default": SensorFireIconDefaultDuotone,
    "light": SensorFireIconLightDuotone,
    "regular": SensorFireIconRegularDuotone,
    "thin": SensorFireIconThinDuotone,
  },
  "sharp": {
    "light": SensorFireIconLightSharp,
    "regular": SensorFireIconRegularSharp,
    "solid": SensorFireIconSolidSharp,
    "thin": SensorFireIconThinSharp,
  },
  "sharp-duotone": {
    "light": SensorFireIconLightSharpDuotone,
    "regular": SensorFireIconRegularSharpDuotone,
    "solid": SensorFireIconSolidSharpDuotone,
    "thin": SensorFireIconThinSharpDuotone,
  },
};

export const SensorFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

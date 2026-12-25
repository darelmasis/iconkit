import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SensorIconLight as SensorIconLightClassic, SensorIconRegular as SensorIconRegularClassic, SensorIconSolid as SensorIconSolidClassic, SensorIconThin as SensorIconThinClassic } from "../static/classic/s.js";
import { SensorIconDefault as SensorIconDefaultDuotone, SensorIconLight as SensorIconLightDuotone, SensorIconRegular as SensorIconRegularDuotone, SensorIconThin as SensorIconThinDuotone } from "../static/duotone/s.js";
import { SensorIconLight as SensorIconLightSharp, SensorIconRegular as SensorIconRegularSharp, SensorIconSolid as SensorIconSolidSharp, SensorIconThin as SensorIconThinSharp } from "../static/sharp/s.js";
import { SensorIconLight as SensorIconLightSharpDuotone, SensorIconRegular as SensorIconRegularSharpDuotone, SensorIconSolid as SensorIconSolidSharpDuotone, SensorIconThin as SensorIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SensorIconLightClassic,
    "regular": SensorIconRegularClassic,
    "solid": SensorIconSolidClassic,
    "thin": SensorIconThinClassic,
  },
  "duotone": {
    "default": SensorIconDefaultDuotone,
    "light": SensorIconLightDuotone,
    "regular": SensorIconRegularDuotone,
    "thin": SensorIconThinDuotone,
  },
  "sharp": {
    "light": SensorIconLightSharp,
    "regular": SensorIconRegularSharp,
    "solid": SensorIconSolidSharp,
    "thin": SensorIconThinSharp,
  },
  "sharp-duotone": {
    "light": SensorIconLightSharpDuotone,
    "regular": SensorIconRegularSharpDuotone,
    "solid": SensorIconSolidSharpDuotone,
    "thin": SensorIconThinSharpDuotone,
  },
};

export const SensorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SensorOnIconLight as SensorOnIconLightClassic, SensorOnIconRegular as SensorOnIconRegularClassic, SensorOnIconSolid as SensorOnIconSolidClassic, SensorOnIconThin as SensorOnIconThinClassic } from "../static/classic/s.js";
import { SensorOnIconDefault as SensorOnIconDefaultDuotone, SensorOnIconLight as SensorOnIconLightDuotone, SensorOnIconRegular as SensorOnIconRegularDuotone, SensorOnIconThin as SensorOnIconThinDuotone } from "../static/duotone/s.js";
import { SensorOnIconLight as SensorOnIconLightSharp, SensorOnIconRegular as SensorOnIconRegularSharp, SensorOnIconSolid as SensorOnIconSolidSharp, SensorOnIconThin as SensorOnIconThinSharp } from "../static/sharp/s.js";
import { SensorOnIconLight as SensorOnIconLightSharpDuotone, SensorOnIconRegular as SensorOnIconRegularSharpDuotone, SensorOnIconSolid as SensorOnIconSolidSharpDuotone, SensorOnIconThin as SensorOnIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SensorOnIconLightClassic,
    "regular": SensorOnIconRegularClassic,
    "solid": SensorOnIconSolidClassic,
    "thin": SensorOnIconThinClassic,
  },
  "duotone": {
    "default": SensorOnIconDefaultDuotone,
    "light": SensorOnIconLightDuotone,
    "regular": SensorOnIconRegularDuotone,
    "thin": SensorOnIconThinDuotone,
  },
  "sharp": {
    "light": SensorOnIconLightSharp,
    "regular": SensorOnIconRegularSharp,
    "solid": SensorOnIconSolidSharp,
    "thin": SensorOnIconThinSharp,
  },
  "sharp-duotone": {
    "light": SensorOnIconLightSharpDuotone,
    "regular": SensorOnIconRegularSharpDuotone,
    "solid": SensorOnIconSolidSharpDuotone,
    "thin": SensorOnIconThinSharpDuotone,
  },
};

export const SensorOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

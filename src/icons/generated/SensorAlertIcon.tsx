import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SensorAlertIconLight as SensorAlertIconLightClassic, SensorAlertIconRegular as SensorAlertIconRegularClassic, SensorAlertIconSolid as SensorAlertIconSolidClassic, SensorAlertIconThin as SensorAlertIconThinClassic } from "../static/classic/s.js";
import { SensorAlertIconDefault as SensorAlertIconDefaultDuotone, SensorAlertIconLight as SensorAlertIconLightDuotone, SensorAlertIconRegular as SensorAlertIconRegularDuotone, SensorAlertIconThin as SensorAlertIconThinDuotone } from "../static/duotone/s.js";
import { SensorAlertIconLight as SensorAlertIconLightSharp, SensorAlertIconRegular as SensorAlertIconRegularSharp, SensorAlertIconSolid as SensorAlertIconSolidSharp, SensorAlertIconThin as SensorAlertIconThinSharp } from "../static/sharp/s.js";
import { SensorAlertIconLight as SensorAlertIconLightSharpDuotone, SensorAlertIconRegular as SensorAlertIconRegularSharpDuotone, SensorAlertIconSolid as SensorAlertIconSolidSharpDuotone, SensorAlertIconThin as SensorAlertIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SensorAlertIconLightClassic,
    "regular": SensorAlertIconRegularClassic,
    "solid": SensorAlertIconSolidClassic,
    "thin": SensorAlertIconThinClassic,
  },
  "duotone": {
    "default": SensorAlertIconDefaultDuotone,
    "light": SensorAlertIconLightDuotone,
    "regular": SensorAlertIconRegularDuotone,
    "thin": SensorAlertIconThinDuotone,
  },
  "sharp": {
    "light": SensorAlertIconLightSharp,
    "regular": SensorAlertIconRegularSharp,
    "solid": SensorAlertIconSolidSharp,
    "thin": SensorAlertIconThinSharp,
  },
  "sharp-duotone": {
    "light": SensorAlertIconLightSharpDuotone,
    "regular": SensorAlertIconRegularSharpDuotone,
    "solid": SensorAlertIconSolidSharpDuotone,
    "thin": SensorAlertIconThinSharpDuotone,
  },
};

export const SensorAlertIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

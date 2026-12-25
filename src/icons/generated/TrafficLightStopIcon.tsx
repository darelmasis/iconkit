import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrafficLightStopIconLight as TrafficLightStopIconLightClassic, TrafficLightStopIconRegular as TrafficLightStopIconRegularClassic, TrafficLightStopIconSolid as TrafficLightStopIconSolidClassic, TrafficLightStopIconThin as TrafficLightStopIconThinClassic } from "../static/classic/t.js";
import { TrafficLightStopIconDefault as TrafficLightStopIconDefaultDuotone, TrafficLightStopIconLight as TrafficLightStopIconLightDuotone, TrafficLightStopIconRegular as TrafficLightStopIconRegularDuotone, TrafficLightStopIconThin as TrafficLightStopIconThinDuotone } from "../static/duotone/t.js";
import { TrafficLightStopIconLight as TrafficLightStopIconLightSharp, TrafficLightStopIconRegular as TrafficLightStopIconRegularSharp, TrafficLightStopIconSolid as TrafficLightStopIconSolidSharp, TrafficLightStopIconThin as TrafficLightStopIconThinSharp } from "../static/sharp/t.js";
import { TrafficLightStopIconLight as TrafficLightStopIconLightSharpDuotone, TrafficLightStopIconRegular as TrafficLightStopIconRegularSharpDuotone, TrafficLightStopIconSolid as TrafficLightStopIconSolidSharpDuotone, TrafficLightStopIconThin as TrafficLightStopIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrafficLightStopIconLightClassic,
    "regular": TrafficLightStopIconRegularClassic,
    "solid": TrafficLightStopIconSolidClassic,
    "thin": TrafficLightStopIconThinClassic,
  },
  "duotone": {
    "default": TrafficLightStopIconDefaultDuotone,
    "light": TrafficLightStopIconLightDuotone,
    "regular": TrafficLightStopIconRegularDuotone,
    "thin": TrafficLightStopIconThinDuotone,
  },
  "sharp": {
    "light": TrafficLightStopIconLightSharp,
    "regular": TrafficLightStopIconRegularSharp,
    "solid": TrafficLightStopIconSolidSharp,
    "thin": TrafficLightStopIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrafficLightStopIconLightSharpDuotone,
    "regular": TrafficLightStopIconRegularSharpDuotone,
    "solid": TrafficLightStopIconSolidSharpDuotone,
    "thin": TrafficLightStopIconThinSharpDuotone,
  },
};

export const TrafficLightStopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

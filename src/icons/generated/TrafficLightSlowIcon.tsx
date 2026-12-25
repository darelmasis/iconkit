import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrafficLightSlowIconLight as TrafficLightSlowIconLightClassic, TrafficLightSlowIconRegular as TrafficLightSlowIconRegularClassic, TrafficLightSlowIconSolid as TrafficLightSlowIconSolidClassic, TrafficLightSlowIconThin as TrafficLightSlowIconThinClassic } from "../static/classic/t.js";
import { TrafficLightSlowIconDefault as TrafficLightSlowIconDefaultDuotone, TrafficLightSlowIconLight as TrafficLightSlowIconLightDuotone, TrafficLightSlowIconRegular as TrafficLightSlowIconRegularDuotone, TrafficLightSlowIconThin as TrafficLightSlowIconThinDuotone } from "../static/duotone/t.js";
import { TrafficLightSlowIconLight as TrafficLightSlowIconLightSharp, TrafficLightSlowIconRegular as TrafficLightSlowIconRegularSharp, TrafficLightSlowIconSolid as TrafficLightSlowIconSolidSharp, TrafficLightSlowIconThin as TrafficLightSlowIconThinSharp } from "../static/sharp/t.js";
import { TrafficLightSlowIconLight as TrafficLightSlowIconLightSharpDuotone, TrafficLightSlowIconRegular as TrafficLightSlowIconRegularSharpDuotone, TrafficLightSlowIconSolid as TrafficLightSlowIconSolidSharpDuotone, TrafficLightSlowIconThin as TrafficLightSlowIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrafficLightSlowIconLightClassic,
    "regular": TrafficLightSlowIconRegularClassic,
    "solid": TrafficLightSlowIconSolidClassic,
    "thin": TrafficLightSlowIconThinClassic,
  },
  "duotone": {
    "default": TrafficLightSlowIconDefaultDuotone,
    "light": TrafficLightSlowIconLightDuotone,
    "regular": TrafficLightSlowIconRegularDuotone,
    "thin": TrafficLightSlowIconThinDuotone,
  },
  "sharp": {
    "light": TrafficLightSlowIconLightSharp,
    "regular": TrafficLightSlowIconRegularSharp,
    "solid": TrafficLightSlowIconSolidSharp,
    "thin": TrafficLightSlowIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrafficLightSlowIconLightSharpDuotone,
    "regular": TrafficLightSlowIconRegularSharpDuotone,
    "solid": TrafficLightSlowIconSolidSharpDuotone,
    "thin": TrafficLightSlowIconThinSharpDuotone,
  },
};

export const TrafficLightSlowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrafficLightGoIconLight as TrafficLightGoIconLightClassic, TrafficLightGoIconRegular as TrafficLightGoIconRegularClassic, TrafficLightGoIconSolid as TrafficLightGoIconSolidClassic, TrafficLightGoIconThin as TrafficLightGoIconThinClassic } from "../static/classic/t.js";
import { TrafficLightGoIconDefault as TrafficLightGoIconDefaultDuotone, TrafficLightGoIconLight as TrafficLightGoIconLightDuotone, TrafficLightGoIconRegular as TrafficLightGoIconRegularDuotone, TrafficLightGoIconThin as TrafficLightGoIconThinDuotone } from "../static/duotone/t.js";
import { TrafficLightGoIconLight as TrafficLightGoIconLightSharp, TrafficLightGoIconRegular as TrafficLightGoIconRegularSharp, TrafficLightGoIconSolid as TrafficLightGoIconSolidSharp, TrafficLightGoIconThin as TrafficLightGoIconThinSharp } from "../static/sharp/t.js";
import { TrafficLightGoIconLight as TrafficLightGoIconLightSharpDuotone, TrafficLightGoIconRegular as TrafficLightGoIconRegularSharpDuotone, TrafficLightGoIconSolid as TrafficLightGoIconSolidSharpDuotone, TrafficLightGoIconThin as TrafficLightGoIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrafficLightGoIconLightClassic,
    "regular": TrafficLightGoIconRegularClassic,
    "solid": TrafficLightGoIconSolidClassic,
    "thin": TrafficLightGoIconThinClassic,
  },
  "duotone": {
    "default": TrafficLightGoIconDefaultDuotone,
    "light": TrafficLightGoIconLightDuotone,
    "regular": TrafficLightGoIconRegularDuotone,
    "thin": TrafficLightGoIconThinDuotone,
  },
  "sharp": {
    "light": TrafficLightGoIconLightSharp,
    "regular": TrafficLightGoIconRegularSharp,
    "solid": TrafficLightGoIconSolidSharp,
    "thin": TrafficLightGoIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrafficLightGoIconLightSharpDuotone,
    "regular": TrafficLightGoIconRegularSharpDuotone,
    "solid": TrafficLightGoIconSolidSharpDuotone,
    "thin": TrafficLightGoIconThinSharpDuotone,
  },
};

export const TrafficLightGoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrafficLightIconLight as TrafficLightIconLightClassic, TrafficLightIconRegular as TrafficLightIconRegularClassic, TrafficLightIconSolid as TrafficLightIconSolidClassic, TrafficLightIconThin as TrafficLightIconThinClassic } from "../static/classic/t.js";
import { TrafficLightIconDefault as TrafficLightIconDefaultDuotone, TrafficLightIconLight as TrafficLightIconLightDuotone, TrafficLightIconRegular as TrafficLightIconRegularDuotone, TrafficLightIconThin as TrafficLightIconThinDuotone } from "../static/duotone/t.js";
import { TrafficLightIconLight as TrafficLightIconLightSharp, TrafficLightIconRegular as TrafficLightIconRegularSharp, TrafficLightIconSolid as TrafficLightIconSolidSharp, TrafficLightIconThin as TrafficLightIconThinSharp } from "../static/sharp/t.js";
import { TrafficLightIconLight as TrafficLightIconLightSharpDuotone, TrafficLightIconRegular as TrafficLightIconRegularSharpDuotone, TrafficLightIconSolid as TrafficLightIconSolidSharpDuotone, TrafficLightIconThin as TrafficLightIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrafficLightIconLightClassic,
    "regular": TrafficLightIconRegularClassic,
    "solid": TrafficLightIconSolidClassic,
    "thin": TrafficLightIconThinClassic,
  },
  "duotone": {
    "default": TrafficLightIconDefaultDuotone,
    "light": TrafficLightIconLightDuotone,
    "regular": TrafficLightIconRegularDuotone,
    "thin": TrafficLightIconThinDuotone,
  },
  "sharp": {
    "light": TrafficLightIconLightSharp,
    "regular": TrafficLightIconRegularSharp,
    "solid": TrafficLightIconSolidSharp,
    "thin": TrafficLightIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrafficLightIconLightSharpDuotone,
    "regular": TrafficLightIconRegularSharpDuotone,
    "solid": TrafficLightIconSolidSharpDuotone,
    "thin": TrafficLightIconThinSharpDuotone,
  },
};

export const TrafficLightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

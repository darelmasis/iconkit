import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TrafficConeIconLight as TrafficConeIconLightClassic, TrafficConeIconRegular as TrafficConeIconRegularClassic, TrafficConeIconSolid as TrafficConeIconSolidClassic, TrafficConeIconThin as TrafficConeIconThinClassic } from "../static/classic/t.js";
import { TrafficConeIconDefault as TrafficConeIconDefaultDuotone, TrafficConeIconLight as TrafficConeIconLightDuotone, TrafficConeIconRegular as TrafficConeIconRegularDuotone, TrafficConeIconThin as TrafficConeIconThinDuotone } from "../static/duotone/t.js";
import { TrafficConeIconLight as TrafficConeIconLightSharp, TrafficConeIconRegular as TrafficConeIconRegularSharp, TrafficConeIconSolid as TrafficConeIconSolidSharp, TrafficConeIconThin as TrafficConeIconThinSharp } from "../static/sharp/t.js";
import { TrafficConeIconLight as TrafficConeIconLightSharpDuotone, TrafficConeIconRegular as TrafficConeIconRegularSharpDuotone, TrafficConeIconSolid as TrafficConeIconSolidSharpDuotone, TrafficConeIconThin as TrafficConeIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TrafficConeIconLightClassic,
    "regular": TrafficConeIconRegularClassic,
    "solid": TrafficConeIconSolidClassic,
    "thin": TrafficConeIconThinClassic,
  },
  "duotone": {
    "default": TrafficConeIconDefaultDuotone,
    "light": TrafficConeIconLightDuotone,
    "regular": TrafficConeIconRegularDuotone,
    "thin": TrafficConeIconThinDuotone,
  },
  "sharp": {
    "light": TrafficConeIconLightSharp,
    "regular": TrafficConeIconRegularSharp,
    "solid": TrafficConeIconSolidSharp,
    "thin": TrafficConeIconThinSharp,
  },
  "sharp-duotone": {
    "light": TrafficConeIconLightSharpDuotone,
    "regular": TrafficConeIconRegularSharpDuotone,
    "solid": TrafficConeIconSolidSharpDuotone,
    "thin": TrafficConeIconThinSharpDuotone,
  },
};

export const TrafficConeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

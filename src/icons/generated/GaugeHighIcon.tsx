import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GaugeHighIconLight as GaugeHighIconLightClassic, GaugeHighIconRegular as GaugeHighIconRegularClassic, GaugeHighIconSolid as GaugeHighIconSolidClassic, GaugeHighIconThin as GaugeHighIconThinClassic } from "../static/classic/g.js";
import { GaugeHighIconDefault as GaugeHighIconDefaultDuotone, GaugeHighIconLight as GaugeHighIconLightDuotone, GaugeHighIconRegular as GaugeHighIconRegularDuotone, GaugeHighIconThin as GaugeHighIconThinDuotone } from "../static/duotone/g.js";
import { GaugeHighIconLight as GaugeHighIconLightSharp, GaugeHighIconRegular as GaugeHighIconRegularSharp, GaugeHighIconSolid as GaugeHighIconSolidSharp, GaugeHighIconThin as GaugeHighIconThinSharp } from "../static/sharp/g.js";
import { GaugeHighIconLight as GaugeHighIconLightSharpDuotone, GaugeHighIconRegular as GaugeHighIconRegularSharpDuotone, GaugeHighIconSolid as GaugeHighIconSolidSharpDuotone, GaugeHighIconThin as GaugeHighIconThinSharpDuotone } from "../static/sharp-duotone/g.js";
import { GaugeHighIconDuoSemibold as GaugeHighIconDuoSemiboldUtility, GaugeHighIconFillSemibold as GaugeHighIconFillSemiboldUtility, GaugeHighIconSemibold as GaugeHighIconSemiboldUtility } from "../static/utility/g.js";
import { GaugeHighIconSemibold as GaugeHighIconSemiboldWhiteboard } from "../static/whiteboard/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GaugeHighIconLightClassic,
    "regular": GaugeHighIconRegularClassic,
    "solid": GaugeHighIconSolidClassic,
    "thin": GaugeHighIconThinClassic,
  },
  "duotone": {
    "default": GaugeHighIconDefaultDuotone,
    "light": GaugeHighIconLightDuotone,
    "regular": GaugeHighIconRegularDuotone,
    "thin": GaugeHighIconThinDuotone,
  },
  "sharp": {
    "light": GaugeHighIconLightSharp,
    "regular": GaugeHighIconRegularSharp,
    "solid": GaugeHighIconSolidSharp,
    "thin": GaugeHighIconThinSharp,
  },
  "sharp-duotone": {
    "light": GaugeHighIconLightSharpDuotone,
    "regular": GaugeHighIconRegularSharpDuotone,
    "solid": GaugeHighIconSolidSharpDuotone,
    "thin": GaugeHighIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": GaugeHighIconDuoSemiboldUtility,
    "fill-semibold": GaugeHighIconFillSemiboldUtility,
    "semibold": GaugeHighIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": GaugeHighIconSemiboldWhiteboard,
  },
};

export const GaugeHighIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WaterIconLight as WaterIconLightClassic, WaterIconRegular as WaterIconRegularClassic, WaterIconSolid as WaterIconSolidClassic, WaterIconThin as WaterIconThinClassic } from "../static/classic/w.js";
import { WaterIconDefault as WaterIconDefaultDuotone, WaterIconLight as WaterIconLightDuotone, WaterIconRegular as WaterIconRegularDuotone, WaterIconThin as WaterIconThinDuotone } from "../static/duotone/w.js";
import { WaterIconLight as WaterIconLightSharp, WaterIconRegular as WaterIconRegularSharp, WaterIconSolid as WaterIconSolidSharp, WaterIconThin as WaterIconThinSharp } from "../static/sharp/w.js";
import { WaterIconLight as WaterIconLightSharpDuotone, WaterIconRegular as WaterIconRegularSharpDuotone, WaterIconSolid as WaterIconSolidSharpDuotone, WaterIconThin as WaterIconThinSharpDuotone } from "../static/sharp-duotone/w.js";
import { WaterIconDuoSemibold as WaterIconDuoSemiboldUtility, WaterIconFillSemibold as WaterIconFillSemiboldUtility, WaterIconSemibold as WaterIconSemiboldUtility } from "../static/utility/w.js";
import { WaterIconSemibold as WaterIconSemiboldWhiteboard } from "../static/whiteboard/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WaterIconLightClassic,
    "regular": WaterIconRegularClassic,
    "solid": WaterIconSolidClassic,
    "thin": WaterIconThinClassic,
  },
  "duotone": {
    "default": WaterIconDefaultDuotone,
    "light": WaterIconLightDuotone,
    "regular": WaterIconRegularDuotone,
    "thin": WaterIconThinDuotone,
  },
  "sharp": {
    "light": WaterIconLightSharp,
    "regular": WaterIconRegularSharp,
    "solid": WaterIconSolidSharp,
    "thin": WaterIconThinSharp,
  },
  "sharp-duotone": {
    "light": WaterIconLightSharpDuotone,
    "regular": WaterIconRegularSharpDuotone,
    "solid": WaterIconSolidSharpDuotone,
    "thin": WaterIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": WaterIconDuoSemiboldUtility,
    "fill-semibold": WaterIconFillSemiboldUtility,
    "semibold": WaterIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": WaterIconSemiboldWhiteboard,
  },
};

export const WaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

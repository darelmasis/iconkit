import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleDollarIconLight as CircleDollarIconLightClassic, CircleDollarIconRegular as CircleDollarIconRegularClassic, CircleDollarIconSolid as CircleDollarIconSolidClassic, CircleDollarIconThin as CircleDollarIconThinClassic } from "../static/classic/c.js";
import { CircleDollarIconDefault as CircleDollarIconDefaultDuotone, CircleDollarIconLight as CircleDollarIconLightDuotone, CircleDollarIconRegular as CircleDollarIconRegularDuotone, CircleDollarIconThin as CircleDollarIconThinDuotone } from "../static/duotone/c.js";
import { CircleDollarIconLight as CircleDollarIconLightSharp, CircleDollarIconRegular as CircleDollarIconRegularSharp, CircleDollarIconSolid as CircleDollarIconSolidSharp, CircleDollarIconThin as CircleDollarIconThinSharp } from "../static/sharp/c.js";
import { CircleDollarIconLight as CircleDollarIconLightSharpDuotone, CircleDollarIconRegular as CircleDollarIconRegularSharpDuotone, CircleDollarIconSolid as CircleDollarIconSolidSharpDuotone, CircleDollarIconThin as CircleDollarIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CircleDollarIconDuoSemibold as CircleDollarIconDuoSemiboldUtility, CircleDollarIconFillSemibold as CircleDollarIconFillSemiboldUtility, CircleDollarIconSemibold as CircleDollarIconSemiboldUtility } from "../static/utility/c.js";
import { CircleDollarIconSemibold as CircleDollarIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleDollarIconLightClassic,
    "regular": CircleDollarIconRegularClassic,
    "solid": CircleDollarIconSolidClassic,
    "thin": CircleDollarIconThinClassic,
  },
  "duotone": {
    "default": CircleDollarIconDefaultDuotone,
    "light": CircleDollarIconLightDuotone,
    "regular": CircleDollarIconRegularDuotone,
    "thin": CircleDollarIconThinDuotone,
  },
  "sharp": {
    "light": CircleDollarIconLightSharp,
    "regular": CircleDollarIconRegularSharp,
    "solid": CircleDollarIconSolidSharp,
    "thin": CircleDollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleDollarIconLightSharpDuotone,
    "regular": CircleDollarIconRegularSharpDuotone,
    "solid": CircleDollarIconSolidSharpDuotone,
    "thin": CircleDollarIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CircleDollarIconDuoSemiboldUtility,
    "fill-semibold": CircleDollarIconFillSemiboldUtility,
    "semibold": CircleDollarIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": CircleDollarIconSemiboldWhiteboard,
  },
};

export const CircleDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

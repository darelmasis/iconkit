import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DollarIconLight as DollarIconLightClassic, DollarIconRegular as DollarIconRegularClassic, DollarIconSolid as DollarIconSolidClassic, DollarIconThin as DollarIconThinClassic } from "../static/classic/d.js";
import { DollarIconDefault as DollarIconDefaultDuotone, DollarIconLight as DollarIconLightDuotone, DollarIconRegular as DollarIconRegularDuotone, DollarIconThin as DollarIconThinDuotone } from "../static/duotone/d.js";
import { DollarIconLight as DollarIconLightSharp, DollarIconRegular as DollarIconRegularSharp, DollarIconSolid as DollarIconSolidSharp, DollarIconThin as DollarIconThinSharp } from "../static/sharp/d.js";
import { DollarIconLight as DollarIconLightSharpDuotone, DollarIconRegular as DollarIconRegularSharpDuotone, DollarIconSolid as DollarIconSolidSharpDuotone, DollarIconThin as DollarIconThinSharpDuotone } from "../static/sharp-duotone/d.js";
import { DollarIconDuoSemibold as DollarIconDuoSemiboldUtility, DollarIconFillSemibold as DollarIconFillSemiboldUtility, DollarIconSemibold as DollarIconSemiboldUtility } from "../static/utility/d.js";
import { DollarIconSemibold as DollarIconSemiboldWhiteboard } from "../static/whiteboard/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DollarIconLightClassic,
    "regular": DollarIconRegularClassic,
    "solid": DollarIconSolidClassic,
    "thin": DollarIconThinClassic,
  },
  "duotone": {
    "default": DollarIconDefaultDuotone,
    "light": DollarIconLightDuotone,
    "regular": DollarIconRegularDuotone,
    "thin": DollarIconThinDuotone,
  },
  "sharp": {
    "light": DollarIconLightSharp,
    "regular": DollarIconRegularSharp,
    "solid": DollarIconSolidSharp,
    "thin": DollarIconThinSharp,
  },
  "sharp-duotone": {
    "light": DollarIconLightSharpDuotone,
    "regular": DollarIconRegularSharpDuotone,
    "solid": DollarIconSolidSharpDuotone,
    "thin": DollarIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": DollarIconDuoSemiboldUtility,
    "fill-semibold": DollarIconFillSemiboldUtility,
    "semibold": DollarIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": DollarIconSemiboldWhiteboard,
  },
};

export const DollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

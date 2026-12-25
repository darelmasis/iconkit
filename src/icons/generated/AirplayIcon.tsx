import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AirplayIconLight as AirplayIconLightClassic, AirplayIconRegular as AirplayIconRegularClassic, AirplayIconSolid as AirplayIconSolidClassic, AirplayIconThin as AirplayIconThinClassic } from "../static/classic/a.js";
import { AirplayIconDefault as AirplayIconDefaultDuotone, AirplayIconLight as AirplayIconLightDuotone, AirplayIconRegular as AirplayIconRegularDuotone, AirplayIconThin as AirplayIconThinDuotone } from "../static/duotone/a.js";
import { AirplayIconLight as AirplayIconLightSharp, AirplayIconRegular as AirplayIconRegularSharp, AirplayIconSolid as AirplayIconSolidSharp, AirplayIconThin as AirplayIconThinSharp } from "../static/sharp/a.js";
import { AirplayIconLight as AirplayIconLightSharpDuotone, AirplayIconRegular as AirplayIconRegularSharpDuotone, AirplayIconSolid as AirplayIconSolidSharpDuotone, AirplayIconThin as AirplayIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { AirplayIconDuoSemibold as AirplayIconDuoSemiboldUtility, AirplayIconFillSemibold as AirplayIconFillSemiboldUtility, AirplayIconSemibold as AirplayIconSemiboldUtility } from "../static/utility/a.js";
import { AirplayIconSemibold as AirplayIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AirplayIconLightClassic,
    "regular": AirplayIconRegularClassic,
    "solid": AirplayIconSolidClassic,
    "thin": AirplayIconThinClassic,
  },
  "duotone": {
    "default": AirplayIconDefaultDuotone,
    "light": AirplayIconLightDuotone,
    "regular": AirplayIconRegularDuotone,
    "thin": AirplayIconThinDuotone,
  },
  "sharp": {
    "light": AirplayIconLightSharp,
    "regular": AirplayIconRegularSharp,
    "solid": AirplayIconSolidSharp,
    "thin": AirplayIconThinSharp,
  },
  "sharp-duotone": {
    "light": AirplayIconLightSharpDuotone,
    "regular": AirplayIconRegularSharpDuotone,
    "solid": AirplayIconSolidSharpDuotone,
    "thin": AirplayIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": AirplayIconDuoSemiboldUtility,
    "fill-semibold": AirplayIconFillSemiboldUtility,
    "semibold": AirplayIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": AirplayIconSemiboldWhiteboard,
  },
};

export const AirplayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

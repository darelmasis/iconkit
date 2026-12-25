import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LandmarkAltIconLight as LandmarkAltIconLightClassic, LandmarkAltIconRegular as LandmarkAltIconRegularClassic, LandmarkAltIconSolid as LandmarkAltIconSolidClassic, LandmarkAltIconThin as LandmarkAltIconThinClassic } from "../static/classic/l.js";
import { LandmarkAltIconDefault as LandmarkAltIconDefaultDuotone, LandmarkAltIconLight as LandmarkAltIconLightDuotone, LandmarkAltIconRegular as LandmarkAltIconRegularDuotone, LandmarkAltIconThin as LandmarkAltIconThinDuotone } from "../static/duotone/l.js";
import { LandmarkAltIconLight as LandmarkAltIconLightSharp, LandmarkAltIconRegular as LandmarkAltIconRegularSharp, LandmarkAltIconSolid as LandmarkAltIconSolidSharp, LandmarkAltIconThin as LandmarkAltIconThinSharp } from "../static/sharp/l.js";
import { LandmarkAltIconLight as LandmarkAltIconLightSharpDuotone, LandmarkAltIconRegular as LandmarkAltIconRegularSharpDuotone, LandmarkAltIconSolid as LandmarkAltIconSolidSharpDuotone, LandmarkAltIconThin as LandmarkAltIconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { LandmarkAltIconDuoSemibold as LandmarkAltIconDuoSemiboldUtility, LandmarkAltIconFillSemibold as LandmarkAltIconFillSemiboldUtility, LandmarkAltIconSemibold as LandmarkAltIconSemiboldUtility } from "../static/utility/l.js";
import { LandmarkAltIconSemibold as LandmarkAltIconSemiboldWhiteboard } from "../static/whiteboard/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LandmarkAltIconLightClassic,
    "regular": LandmarkAltIconRegularClassic,
    "solid": LandmarkAltIconSolidClassic,
    "thin": LandmarkAltIconThinClassic,
  },
  "duotone": {
    "default": LandmarkAltIconDefaultDuotone,
    "light": LandmarkAltIconLightDuotone,
    "regular": LandmarkAltIconRegularDuotone,
    "thin": LandmarkAltIconThinDuotone,
  },
  "sharp": {
    "light": LandmarkAltIconLightSharp,
    "regular": LandmarkAltIconRegularSharp,
    "solid": LandmarkAltIconSolidSharp,
    "thin": LandmarkAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": LandmarkAltIconLightSharpDuotone,
    "regular": LandmarkAltIconRegularSharpDuotone,
    "solid": LandmarkAltIconSolidSharpDuotone,
    "thin": LandmarkAltIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": LandmarkAltIconDuoSemiboldUtility,
    "fill-semibold": LandmarkAltIconFillSemiboldUtility,
    "semibold": LandmarkAltIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": LandmarkAltIconSemiboldWhiteboard,
  },
};

export const LandmarkAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

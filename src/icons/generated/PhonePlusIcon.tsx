import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhonePlusIconLight as PhonePlusIconLightClassic, PhonePlusIconRegular as PhonePlusIconRegularClassic, PhonePlusIconSolid as PhonePlusIconSolidClassic, PhonePlusIconThin as PhonePlusIconThinClassic } from "../static/classic/p.js";
import { PhonePlusIconDefault as PhonePlusIconDefaultDuotone, PhonePlusIconLight as PhonePlusIconLightDuotone, PhonePlusIconRegular as PhonePlusIconRegularDuotone, PhonePlusIconThin as PhonePlusIconThinDuotone } from "../static/duotone/p.js";
import { PhonePlusIconLight as PhonePlusIconLightSharp, PhonePlusIconRegular as PhonePlusIconRegularSharp, PhonePlusIconSolid as PhonePlusIconSolidSharp, PhonePlusIconThin as PhonePlusIconThinSharp } from "../static/sharp/p.js";
import { PhonePlusIconLight as PhonePlusIconLightSharpDuotone, PhonePlusIconRegular as PhonePlusIconRegularSharpDuotone, PhonePlusIconSolid as PhonePlusIconSolidSharpDuotone, PhonePlusIconThin as PhonePlusIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PhonePlusIconDuoSemibold as PhonePlusIconDuoSemiboldUtility, PhonePlusIconFillSemibold as PhonePlusIconFillSemiboldUtility, PhonePlusIconSemibold as PhonePlusIconSemiboldUtility } from "../static/utility/p.js";
import { PhonePlusIconSemibold as PhonePlusIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhonePlusIconLightClassic,
    "regular": PhonePlusIconRegularClassic,
    "solid": PhonePlusIconSolidClassic,
    "thin": PhonePlusIconThinClassic,
  },
  "duotone": {
    "default": PhonePlusIconDefaultDuotone,
    "light": PhonePlusIconLightDuotone,
    "regular": PhonePlusIconRegularDuotone,
    "thin": PhonePlusIconThinDuotone,
  },
  "sharp": {
    "light": PhonePlusIconLightSharp,
    "regular": PhonePlusIconRegularSharp,
    "solid": PhonePlusIconSolidSharp,
    "thin": PhonePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhonePlusIconLightSharpDuotone,
    "regular": PhonePlusIconRegularSharpDuotone,
    "solid": PhonePlusIconSolidSharpDuotone,
    "thin": PhonePlusIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": PhonePlusIconDuoSemiboldUtility,
    "fill-semibold": PhonePlusIconFillSemiboldUtility,
    "semibold": PhonePlusIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": PhonePlusIconSemiboldWhiteboard,
  },
};

export const PhonePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

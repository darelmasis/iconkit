import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhoneHangupIconLight as PhoneHangupIconLightClassic, PhoneHangupIconRegular as PhoneHangupIconRegularClassic, PhoneHangupIconSolid as PhoneHangupIconSolidClassic, PhoneHangupIconThin as PhoneHangupIconThinClassic } from "../static/classic/p.js";
import { PhoneHangupIconDefault as PhoneHangupIconDefaultDuotone, PhoneHangupIconLight as PhoneHangupIconLightDuotone, PhoneHangupIconRegular as PhoneHangupIconRegularDuotone, PhoneHangupIconThin as PhoneHangupIconThinDuotone } from "../static/duotone/p.js";
import { PhoneHangupIconLight as PhoneHangupIconLightSharp, PhoneHangupIconRegular as PhoneHangupIconRegularSharp, PhoneHangupIconSolid as PhoneHangupIconSolidSharp, PhoneHangupIconThin as PhoneHangupIconThinSharp } from "../static/sharp/p.js";
import { PhoneHangupIconLight as PhoneHangupIconLightSharpDuotone, PhoneHangupIconRegular as PhoneHangupIconRegularSharpDuotone, PhoneHangupIconSolid as PhoneHangupIconSolidSharpDuotone, PhoneHangupIconThin as PhoneHangupIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PhoneHangupIconDuoSemibold as PhoneHangupIconDuoSemiboldUtility, PhoneHangupIconFillSemibold as PhoneHangupIconFillSemiboldUtility, PhoneHangupIconSemibold as PhoneHangupIconSemiboldUtility } from "../static/utility/p.js";
import { PhoneHangupIconSemibold as PhoneHangupIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhoneHangupIconLightClassic,
    "regular": PhoneHangupIconRegularClassic,
    "solid": PhoneHangupIconSolidClassic,
    "thin": PhoneHangupIconThinClassic,
  },
  "duotone": {
    "default": PhoneHangupIconDefaultDuotone,
    "light": PhoneHangupIconLightDuotone,
    "regular": PhoneHangupIconRegularDuotone,
    "thin": PhoneHangupIconThinDuotone,
  },
  "sharp": {
    "light": PhoneHangupIconLightSharp,
    "regular": PhoneHangupIconRegularSharp,
    "solid": PhoneHangupIconSolidSharp,
    "thin": PhoneHangupIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhoneHangupIconLightSharpDuotone,
    "regular": PhoneHangupIconRegularSharpDuotone,
    "solid": PhoneHangupIconSolidSharpDuotone,
    "thin": PhoneHangupIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": PhoneHangupIconDuoSemiboldUtility,
    "fill-semibold": PhoneHangupIconFillSemiboldUtility,
    "semibold": PhoneHangupIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": PhoneHangupIconSemiboldWhiteboard,
  },
};

export const PhoneHangupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

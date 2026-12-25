import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhoneXmarkIconLight as PhoneXmarkIconLightClassic, PhoneXmarkIconRegular as PhoneXmarkIconRegularClassic, PhoneXmarkIconSolid as PhoneXmarkIconSolidClassic, PhoneXmarkIconThin as PhoneXmarkIconThinClassic } from "../static/classic/p.js";
import { PhoneXmarkIconDefault as PhoneXmarkIconDefaultDuotone, PhoneXmarkIconLight as PhoneXmarkIconLightDuotone, PhoneXmarkIconRegular as PhoneXmarkIconRegularDuotone, PhoneXmarkIconThin as PhoneXmarkIconThinDuotone } from "../static/duotone/p.js";
import { PhoneXmarkIconLight as PhoneXmarkIconLightSharp, PhoneXmarkIconRegular as PhoneXmarkIconRegularSharp, PhoneXmarkIconSolid as PhoneXmarkIconSolidSharp, PhoneXmarkIconThin as PhoneXmarkIconThinSharp } from "../static/sharp/p.js";
import { PhoneXmarkIconLight as PhoneXmarkIconLightSharpDuotone, PhoneXmarkIconRegular as PhoneXmarkIconRegularSharpDuotone, PhoneXmarkIconSolid as PhoneXmarkIconSolidSharpDuotone, PhoneXmarkIconThin as PhoneXmarkIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PhoneXmarkIconDuoSemibold as PhoneXmarkIconDuoSemiboldUtility, PhoneXmarkIconFillSemibold as PhoneXmarkIconFillSemiboldUtility, PhoneXmarkIconSemibold as PhoneXmarkIconSemiboldUtility } from "../static/utility/p.js";
import { PhoneXmarkIconSemibold as PhoneXmarkIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhoneXmarkIconLightClassic,
    "regular": PhoneXmarkIconRegularClassic,
    "solid": PhoneXmarkIconSolidClassic,
    "thin": PhoneXmarkIconThinClassic,
  },
  "duotone": {
    "default": PhoneXmarkIconDefaultDuotone,
    "light": PhoneXmarkIconLightDuotone,
    "regular": PhoneXmarkIconRegularDuotone,
    "thin": PhoneXmarkIconThinDuotone,
  },
  "sharp": {
    "light": PhoneXmarkIconLightSharp,
    "regular": PhoneXmarkIconRegularSharp,
    "solid": PhoneXmarkIconSolidSharp,
    "thin": PhoneXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhoneXmarkIconLightSharpDuotone,
    "regular": PhoneXmarkIconRegularSharpDuotone,
    "solid": PhoneXmarkIconSolidSharpDuotone,
    "thin": PhoneXmarkIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": PhoneXmarkIconDuoSemiboldUtility,
    "fill-semibold": PhoneXmarkIconFillSemiboldUtility,
    "semibold": PhoneXmarkIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": PhoneXmarkIconSemiboldWhiteboard,
  },
};

export const PhoneXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhoneArrowRightIconLight as PhoneArrowRightIconLightClassic, PhoneArrowRightIconRegular as PhoneArrowRightIconRegularClassic, PhoneArrowRightIconSolid as PhoneArrowRightIconSolidClassic, PhoneArrowRightIconThin as PhoneArrowRightIconThinClassic } from "../static/classic/p.js";
import { PhoneArrowRightIconDefault as PhoneArrowRightIconDefaultDuotone, PhoneArrowRightIconLight as PhoneArrowRightIconLightDuotone, PhoneArrowRightIconRegular as PhoneArrowRightIconRegularDuotone, PhoneArrowRightIconThin as PhoneArrowRightIconThinDuotone } from "../static/duotone/p.js";
import { PhoneArrowRightIconLight as PhoneArrowRightIconLightSharp, PhoneArrowRightIconRegular as PhoneArrowRightIconRegularSharp, PhoneArrowRightIconSolid as PhoneArrowRightIconSolidSharp, PhoneArrowRightIconThin as PhoneArrowRightIconThinSharp } from "../static/sharp/p.js";
import { PhoneArrowRightIconLight as PhoneArrowRightIconLightSharpDuotone, PhoneArrowRightIconRegular as PhoneArrowRightIconRegularSharpDuotone, PhoneArrowRightIconSolid as PhoneArrowRightIconSolidSharpDuotone, PhoneArrowRightIconThin as PhoneArrowRightIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PhoneArrowRightIconDuoSemibold as PhoneArrowRightIconDuoSemiboldUtility, PhoneArrowRightIconFillSemibold as PhoneArrowRightIconFillSemiboldUtility, PhoneArrowRightIconSemibold as PhoneArrowRightIconSemiboldUtility } from "../static/utility/p.js";
import { PhoneArrowRightIconSemibold as PhoneArrowRightIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhoneArrowRightIconLightClassic,
    "regular": PhoneArrowRightIconRegularClassic,
    "solid": PhoneArrowRightIconSolidClassic,
    "thin": PhoneArrowRightIconThinClassic,
  },
  "duotone": {
    "default": PhoneArrowRightIconDefaultDuotone,
    "light": PhoneArrowRightIconLightDuotone,
    "regular": PhoneArrowRightIconRegularDuotone,
    "thin": PhoneArrowRightIconThinDuotone,
  },
  "sharp": {
    "light": PhoneArrowRightIconLightSharp,
    "regular": PhoneArrowRightIconRegularSharp,
    "solid": PhoneArrowRightIconSolidSharp,
    "thin": PhoneArrowRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhoneArrowRightIconLightSharpDuotone,
    "regular": PhoneArrowRightIconRegularSharpDuotone,
    "solid": PhoneArrowRightIconSolidSharpDuotone,
    "thin": PhoneArrowRightIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": PhoneArrowRightIconDuoSemiboldUtility,
    "fill-semibold": PhoneArrowRightIconFillSemiboldUtility,
    "semibold": PhoneArrowRightIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": PhoneArrowRightIconSemiboldWhiteboard,
  },
};

export const PhoneArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

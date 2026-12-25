import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhoneArrowDownIconLight as PhoneArrowDownIconLightClassic, PhoneArrowDownIconRegular as PhoneArrowDownIconRegularClassic, PhoneArrowDownIconSolid as PhoneArrowDownIconSolidClassic, PhoneArrowDownIconThin as PhoneArrowDownIconThinClassic } from "../static/classic/p.js";
import { PhoneArrowDownIconDefault as PhoneArrowDownIconDefaultDuotone, PhoneArrowDownIconLight as PhoneArrowDownIconLightDuotone, PhoneArrowDownIconRegular as PhoneArrowDownIconRegularDuotone, PhoneArrowDownIconThin as PhoneArrowDownIconThinDuotone } from "../static/duotone/p.js";
import { PhoneArrowDownIconLight as PhoneArrowDownIconLightSharp, PhoneArrowDownIconRegular as PhoneArrowDownIconRegularSharp, PhoneArrowDownIconSolid as PhoneArrowDownIconSolidSharp, PhoneArrowDownIconThin as PhoneArrowDownIconThinSharp } from "../static/sharp/p.js";
import { PhoneArrowDownIconLight as PhoneArrowDownIconLightSharpDuotone, PhoneArrowDownIconRegular as PhoneArrowDownIconRegularSharpDuotone, PhoneArrowDownIconSolid as PhoneArrowDownIconSolidSharpDuotone, PhoneArrowDownIconThin as PhoneArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PhoneArrowDownIconDuoSemibold as PhoneArrowDownIconDuoSemiboldUtility, PhoneArrowDownIconFillSemibold as PhoneArrowDownIconFillSemiboldUtility, PhoneArrowDownIconSemibold as PhoneArrowDownIconSemiboldUtility } from "../static/utility/p.js";
import { PhoneArrowDownIconSemibold as PhoneArrowDownIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhoneArrowDownIconLightClassic,
    "regular": PhoneArrowDownIconRegularClassic,
    "solid": PhoneArrowDownIconSolidClassic,
    "thin": PhoneArrowDownIconThinClassic,
  },
  "duotone": {
    "default": PhoneArrowDownIconDefaultDuotone,
    "light": PhoneArrowDownIconLightDuotone,
    "regular": PhoneArrowDownIconRegularDuotone,
    "thin": PhoneArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": PhoneArrowDownIconLightSharp,
    "regular": PhoneArrowDownIconRegularSharp,
    "solid": PhoneArrowDownIconSolidSharp,
    "thin": PhoneArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhoneArrowDownIconLightSharpDuotone,
    "regular": PhoneArrowDownIconRegularSharpDuotone,
    "solid": PhoneArrowDownIconSolidSharpDuotone,
    "thin": PhoneArrowDownIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": PhoneArrowDownIconDuoSemiboldUtility,
    "fill-semibold": PhoneArrowDownIconFillSemiboldUtility,
    "semibold": PhoneArrowDownIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": PhoneArrowDownIconSemiboldWhiteboard,
  },
};

export const PhoneArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

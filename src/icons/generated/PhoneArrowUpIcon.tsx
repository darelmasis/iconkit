import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhoneArrowUpIconLight as PhoneArrowUpIconLightClassic, PhoneArrowUpIconRegular as PhoneArrowUpIconRegularClassic, PhoneArrowUpIconSolid as PhoneArrowUpIconSolidClassic, PhoneArrowUpIconThin as PhoneArrowUpIconThinClassic } from "../static/classic/p.js";
import { PhoneArrowUpIconDefault as PhoneArrowUpIconDefaultDuotone, PhoneArrowUpIconLight as PhoneArrowUpIconLightDuotone, PhoneArrowUpIconRegular as PhoneArrowUpIconRegularDuotone, PhoneArrowUpIconThin as PhoneArrowUpIconThinDuotone } from "../static/duotone/p.js";
import { PhoneArrowUpIconLight as PhoneArrowUpIconLightSharp, PhoneArrowUpIconRegular as PhoneArrowUpIconRegularSharp, PhoneArrowUpIconSolid as PhoneArrowUpIconSolidSharp, PhoneArrowUpIconThin as PhoneArrowUpIconThinSharp } from "../static/sharp/p.js";
import { PhoneArrowUpIconLight as PhoneArrowUpIconLightSharpDuotone, PhoneArrowUpIconRegular as PhoneArrowUpIconRegularSharpDuotone, PhoneArrowUpIconSolid as PhoneArrowUpIconSolidSharpDuotone, PhoneArrowUpIconThin as PhoneArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PhoneArrowUpIconDuoSemibold as PhoneArrowUpIconDuoSemiboldUtility, PhoneArrowUpIconFillSemibold as PhoneArrowUpIconFillSemiboldUtility, PhoneArrowUpIconSemibold as PhoneArrowUpIconSemiboldUtility } from "../static/utility/p.js";
import { PhoneArrowUpIconSemibold as PhoneArrowUpIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhoneArrowUpIconLightClassic,
    "regular": PhoneArrowUpIconRegularClassic,
    "solid": PhoneArrowUpIconSolidClassic,
    "thin": PhoneArrowUpIconThinClassic,
  },
  "duotone": {
    "default": PhoneArrowUpIconDefaultDuotone,
    "light": PhoneArrowUpIconLightDuotone,
    "regular": PhoneArrowUpIconRegularDuotone,
    "thin": PhoneArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": PhoneArrowUpIconLightSharp,
    "regular": PhoneArrowUpIconRegularSharp,
    "solid": PhoneArrowUpIconSolidSharp,
    "thin": PhoneArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhoneArrowUpIconLightSharpDuotone,
    "regular": PhoneArrowUpIconRegularSharpDuotone,
    "solid": PhoneArrowUpIconSolidSharpDuotone,
    "thin": PhoneArrowUpIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": PhoneArrowUpIconDuoSemiboldUtility,
    "fill-semibold": PhoneArrowUpIconFillSemiboldUtility,
    "semibold": PhoneArrowUpIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": PhoneArrowUpIconSemiboldWhiteboard,
  },
};

export const PhoneArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

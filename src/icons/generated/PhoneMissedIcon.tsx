import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhoneMissedIconLight as PhoneMissedIconLightClassic, PhoneMissedIconRegular as PhoneMissedIconRegularClassic, PhoneMissedIconSolid as PhoneMissedIconSolidClassic, PhoneMissedIconThin as PhoneMissedIconThinClassic } from "../static/classic/p.js";
import { PhoneMissedIconDefault as PhoneMissedIconDefaultDuotone, PhoneMissedIconLight as PhoneMissedIconLightDuotone, PhoneMissedIconRegular as PhoneMissedIconRegularDuotone, PhoneMissedIconThin as PhoneMissedIconThinDuotone } from "../static/duotone/p.js";
import { PhoneMissedIconLight as PhoneMissedIconLightSharp, PhoneMissedIconRegular as PhoneMissedIconRegularSharp, PhoneMissedIconSolid as PhoneMissedIconSolidSharp, PhoneMissedIconThin as PhoneMissedIconThinSharp } from "../static/sharp/p.js";
import { PhoneMissedIconLight as PhoneMissedIconLightSharpDuotone, PhoneMissedIconRegular as PhoneMissedIconRegularSharpDuotone, PhoneMissedIconSolid as PhoneMissedIconSolidSharpDuotone, PhoneMissedIconThin as PhoneMissedIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhoneMissedIconLightClassic,
    "regular": PhoneMissedIconRegularClassic,
    "solid": PhoneMissedIconSolidClassic,
    "thin": PhoneMissedIconThinClassic,
  },
  "duotone": {
    "default": PhoneMissedIconDefaultDuotone,
    "light": PhoneMissedIconLightDuotone,
    "regular": PhoneMissedIconRegularDuotone,
    "thin": PhoneMissedIconThinDuotone,
  },
  "sharp": {
    "light": PhoneMissedIconLightSharp,
    "regular": PhoneMissedIconRegularSharp,
    "solid": PhoneMissedIconSolidSharp,
    "thin": PhoneMissedIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhoneMissedIconLightSharpDuotone,
    "regular": PhoneMissedIconRegularSharpDuotone,
    "solid": PhoneMissedIconSolidSharpDuotone,
    "thin": PhoneMissedIconThinSharpDuotone,
  },
};

export const PhoneMissedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

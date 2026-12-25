import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CirclePhoneHangupIconLight as CirclePhoneHangupIconLightClassic, CirclePhoneHangupIconRegular as CirclePhoneHangupIconRegularClassic, CirclePhoneHangupIconSolid as CirclePhoneHangupIconSolidClassic, CirclePhoneHangupIconThin as CirclePhoneHangupIconThinClassic } from "../static/classic/c.js";
import { CirclePhoneHangupIconDefault as CirclePhoneHangupIconDefaultDuotone, CirclePhoneHangupIconLight as CirclePhoneHangupIconLightDuotone, CirclePhoneHangupIconRegular as CirclePhoneHangupIconRegularDuotone, CirclePhoneHangupIconThin as CirclePhoneHangupIconThinDuotone } from "../static/duotone/c.js";
import { CirclePhoneHangupIconLight as CirclePhoneHangupIconLightSharp, CirclePhoneHangupIconRegular as CirclePhoneHangupIconRegularSharp, CirclePhoneHangupIconSolid as CirclePhoneHangupIconSolidSharp, CirclePhoneHangupIconThin as CirclePhoneHangupIconThinSharp } from "../static/sharp/c.js";
import { CirclePhoneHangupIconLight as CirclePhoneHangupIconLightSharpDuotone, CirclePhoneHangupIconRegular as CirclePhoneHangupIconRegularSharpDuotone, CirclePhoneHangupIconSolid as CirclePhoneHangupIconSolidSharpDuotone, CirclePhoneHangupIconThin as CirclePhoneHangupIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CirclePhoneHangupIconLightClassic,
    "regular": CirclePhoneHangupIconRegularClassic,
    "solid": CirclePhoneHangupIconSolidClassic,
    "thin": CirclePhoneHangupIconThinClassic,
  },
  "duotone": {
    "default": CirclePhoneHangupIconDefaultDuotone,
    "light": CirclePhoneHangupIconLightDuotone,
    "regular": CirclePhoneHangupIconRegularDuotone,
    "thin": CirclePhoneHangupIconThinDuotone,
  },
  "sharp": {
    "light": CirclePhoneHangupIconLightSharp,
    "regular": CirclePhoneHangupIconRegularSharp,
    "solid": CirclePhoneHangupIconSolidSharp,
    "thin": CirclePhoneHangupIconThinSharp,
  },
  "sharp-duotone": {
    "light": CirclePhoneHangupIconLightSharpDuotone,
    "regular": CirclePhoneHangupIconRegularSharpDuotone,
    "solid": CirclePhoneHangupIconSolidSharpDuotone,
    "thin": CirclePhoneHangupIconThinSharpDuotone,
  },
};

export const CirclePhoneHangupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

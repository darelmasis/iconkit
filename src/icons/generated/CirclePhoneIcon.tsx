import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CirclePhoneIconLight as CirclePhoneIconLightClassic, CirclePhoneIconRegular as CirclePhoneIconRegularClassic, CirclePhoneIconSolid as CirclePhoneIconSolidClassic, CirclePhoneIconThin as CirclePhoneIconThinClassic } from "../static/classic/c.js";
import { CirclePhoneIconDefault as CirclePhoneIconDefaultDuotone, CirclePhoneIconLight as CirclePhoneIconLightDuotone, CirclePhoneIconRegular as CirclePhoneIconRegularDuotone, CirclePhoneIconThin as CirclePhoneIconThinDuotone } from "../static/duotone/c.js";
import { CirclePhoneIconLight as CirclePhoneIconLightSharp, CirclePhoneIconRegular as CirclePhoneIconRegularSharp, CirclePhoneIconSolid as CirclePhoneIconSolidSharp, CirclePhoneIconThin as CirclePhoneIconThinSharp } from "../static/sharp/c.js";
import { CirclePhoneIconLight as CirclePhoneIconLightSharpDuotone, CirclePhoneIconRegular as CirclePhoneIconRegularSharpDuotone, CirclePhoneIconSolid as CirclePhoneIconSolidSharpDuotone, CirclePhoneIconThin as CirclePhoneIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CirclePhoneIconLightClassic,
    "regular": CirclePhoneIconRegularClassic,
    "solid": CirclePhoneIconSolidClassic,
    "thin": CirclePhoneIconThinClassic,
  },
  "duotone": {
    "default": CirclePhoneIconDefaultDuotone,
    "light": CirclePhoneIconLightDuotone,
    "regular": CirclePhoneIconRegularDuotone,
    "thin": CirclePhoneIconThinDuotone,
  },
  "sharp": {
    "light": CirclePhoneIconLightSharp,
    "regular": CirclePhoneIconRegularSharp,
    "solid": CirclePhoneIconSolidSharp,
    "thin": CirclePhoneIconThinSharp,
  },
  "sharp-duotone": {
    "light": CirclePhoneIconLightSharpDuotone,
    "regular": CirclePhoneIconRegularSharpDuotone,
    "solid": CirclePhoneIconSolidSharpDuotone,
    "thin": CirclePhoneIconThinSharpDuotone,
  },
};

export const CirclePhoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

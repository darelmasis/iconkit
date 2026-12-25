import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CirclePhoneFlipIconLight as CirclePhoneFlipIconLightClassic, CirclePhoneFlipIconRegular as CirclePhoneFlipIconRegularClassic, CirclePhoneFlipIconSolid as CirclePhoneFlipIconSolidClassic, CirclePhoneFlipIconThin as CirclePhoneFlipIconThinClassic } from "../static/classic/c.js";
import { CirclePhoneFlipIconDefault as CirclePhoneFlipIconDefaultDuotone, CirclePhoneFlipIconLight as CirclePhoneFlipIconLightDuotone, CirclePhoneFlipIconRegular as CirclePhoneFlipIconRegularDuotone, CirclePhoneFlipIconThin as CirclePhoneFlipIconThinDuotone } from "../static/duotone/c.js";
import { CirclePhoneFlipIconLight as CirclePhoneFlipIconLightSharp, CirclePhoneFlipIconRegular as CirclePhoneFlipIconRegularSharp, CirclePhoneFlipIconSolid as CirclePhoneFlipIconSolidSharp, CirclePhoneFlipIconThin as CirclePhoneFlipIconThinSharp } from "../static/sharp/c.js";
import { CirclePhoneFlipIconLight as CirclePhoneFlipIconLightSharpDuotone, CirclePhoneFlipIconRegular as CirclePhoneFlipIconRegularSharpDuotone, CirclePhoneFlipIconSolid as CirclePhoneFlipIconSolidSharpDuotone, CirclePhoneFlipIconThin as CirclePhoneFlipIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CirclePhoneFlipIconLightClassic,
    "regular": CirclePhoneFlipIconRegularClassic,
    "solid": CirclePhoneFlipIconSolidClassic,
    "thin": CirclePhoneFlipIconThinClassic,
  },
  "duotone": {
    "default": CirclePhoneFlipIconDefaultDuotone,
    "light": CirclePhoneFlipIconLightDuotone,
    "regular": CirclePhoneFlipIconRegularDuotone,
    "thin": CirclePhoneFlipIconThinDuotone,
  },
  "sharp": {
    "light": CirclePhoneFlipIconLightSharp,
    "regular": CirclePhoneFlipIconRegularSharp,
    "solid": CirclePhoneFlipIconSolidSharp,
    "thin": CirclePhoneFlipIconThinSharp,
  },
  "sharp-duotone": {
    "light": CirclePhoneFlipIconLightSharpDuotone,
    "regular": CirclePhoneFlipIconRegularSharpDuotone,
    "solid": CirclePhoneFlipIconSolidSharpDuotone,
    "thin": CirclePhoneFlipIconThinSharpDuotone,
  },
};

export const CirclePhoneFlipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

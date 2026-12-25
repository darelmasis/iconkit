import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CardHeartIconLight as CardHeartIconLightClassic, CardHeartIconRegular as CardHeartIconRegularClassic, CardHeartIconSolid as CardHeartIconSolidClassic, CardHeartIconThin as CardHeartIconThinClassic } from "../static/classic/c.js";
import { CardHeartIconDefault as CardHeartIconDefaultDuotone, CardHeartIconLight as CardHeartIconLightDuotone, CardHeartIconRegular as CardHeartIconRegularDuotone, CardHeartIconThin as CardHeartIconThinDuotone } from "../static/duotone/c.js";
import { CardHeartIconLight as CardHeartIconLightSharp, CardHeartIconRegular as CardHeartIconRegularSharp, CardHeartIconSolid as CardHeartIconSolidSharp, CardHeartIconThin as CardHeartIconThinSharp } from "../static/sharp/c.js";
import { CardHeartIconLight as CardHeartIconLightSharpDuotone, CardHeartIconRegular as CardHeartIconRegularSharpDuotone, CardHeartIconSolid as CardHeartIconSolidSharpDuotone, CardHeartIconThin as CardHeartIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CardHeartIconLightClassic,
    "regular": CardHeartIconRegularClassic,
    "solid": CardHeartIconSolidClassic,
    "thin": CardHeartIconThinClassic,
  },
  "duotone": {
    "default": CardHeartIconDefaultDuotone,
    "light": CardHeartIconLightDuotone,
    "regular": CardHeartIconRegularDuotone,
    "thin": CardHeartIconThinDuotone,
  },
  "sharp": {
    "light": CardHeartIconLightSharp,
    "regular": CardHeartIconRegularSharp,
    "solid": CardHeartIconSolidSharp,
    "thin": CardHeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": CardHeartIconLightSharpDuotone,
    "regular": CardHeartIconRegularSharpDuotone,
    "solid": CardHeartIconSolidSharpDuotone,
    "thin": CardHeartIconThinSharpDuotone,
  },
};

export const CardHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

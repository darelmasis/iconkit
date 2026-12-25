import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CardClubIconLight as CardClubIconLightClassic, CardClubIconRegular as CardClubIconRegularClassic, CardClubIconSolid as CardClubIconSolidClassic, CardClubIconThin as CardClubIconThinClassic } from "../static/classic/c.js";
import { CardClubIconDefault as CardClubIconDefaultDuotone, CardClubIconLight as CardClubIconLightDuotone, CardClubIconRegular as CardClubIconRegularDuotone, CardClubIconThin as CardClubIconThinDuotone } from "../static/duotone/c.js";
import { CardClubIconLight as CardClubIconLightSharp, CardClubIconRegular as CardClubIconRegularSharp, CardClubIconSolid as CardClubIconSolidSharp, CardClubIconThin as CardClubIconThinSharp } from "../static/sharp/c.js";
import { CardClubIconLight as CardClubIconLightSharpDuotone, CardClubIconRegular as CardClubIconRegularSharpDuotone, CardClubIconSolid as CardClubIconSolidSharpDuotone, CardClubIconThin as CardClubIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CardClubIconLightClassic,
    "regular": CardClubIconRegularClassic,
    "solid": CardClubIconSolidClassic,
    "thin": CardClubIconThinClassic,
  },
  "duotone": {
    "default": CardClubIconDefaultDuotone,
    "light": CardClubIconLightDuotone,
    "regular": CardClubIconRegularDuotone,
    "thin": CardClubIconThinDuotone,
  },
  "sharp": {
    "light": CardClubIconLightSharp,
    "regular": CardClubIconRegularSharp,
    "solid": CardClubIconSolidSharp,
    "thin": CardClubIconThinSharp,
  },
  "sharp-duotone": {
    "light": CardClubIconLightSharpDuotone,
    "regular": CardClubIconRegularSharpDuotone,
    "solid": CardClubIconSolidSharpDuotone,
    "thin": CardClubIconThinSharpDuotone,
  },
};

export const CardClubIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

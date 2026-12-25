import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserTieHairIconLight as UserTieHairIconLightClassic, UserTieHairIconRegular as UserTieHairIconRegularClassic, UserTieHairIconSolid as UserTieHairIconSolidClassic, UserTieHairIconThin as UserTieHairIconThinClassic } from "../static/classic/u.js";
import { UserTieHairIconDefault as UserTieHairIconDefaultDuotone, UserTieHairIconLight as UserTieHairIconLightDuotone, UserTieHairIconRegular as UserTieHairIconRegularDuotone, UserTieHairIconThin as UserTieHairIconThinDuotone } from "../static/duotone/u.js";
import { UserTieHairIconLight as UserTieHairIconLightSharp, UserTieHairIconRegular as UserTieHairIconRegularSharp, UserTieHairIconSolid as UserTieHairIconSolidSharp, UserTieHairIconThin as UserTieHairIconThinSharp } from "../static/sharp/u.js";
import { UserTieHairIconLight as UserTieHairIconLightSharpDuotone, UserTieHairIconRegular as UserTieHairIconRegularSharpDuotone, UserTieHairIconSolid as UserTieHairIconSolidSharpDuotone, UserTieHairIconThin as UserTieHairIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserTieHairIconLightClassic,
    "regular": UserTieHairIconRegularClassic,
    "solid": UserTieHairIconSolidClassic,
    "thin": UserTieHairIconThinClassic,
  },
  "duotone": {
    "default": UserTieHairIconDefaultDuotone,
    "light": UserTieHairIconLightDuotone,
    "regular": UserTieHairIconRegularDuotone,
    "thin": UserTieHairIconThinDuotone,
  },
  "sharp": {
    "light": UserTieHairIconLightSharp,
    "regular": UserTieHairIconRegularSharp,
    "solid": UserTieHairIconSolidSharp,
    "thin": UserTieHairIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserTieHairIconLightSharpDuotone,
    "regular": UserTieHairIconRegularSharpDuotone,
    "solid": UserTieHairIconSolidSharpDuotone,
    "thin": UserTieHairIconThinSharpDuotone,
  },
};

export const UserTieHairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

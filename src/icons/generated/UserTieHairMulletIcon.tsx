import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserTieHairMulletIconLight as UserTieHairMulletIconLightClassic, UserTieHairMulletIconRegular as UserTieHairMulletIconRegularClassic, UserTieHairMulletIconSolid as UserTieHairMulletIconSolidClassic, UserTieHairMulletIconThin as UserTieHairMulletIconThinClassic } from "../static/classic/u.js";
import { UserTieHairMulletIconDefault as UserTieHairMulletIconDefaultDuotone, UserTieHairMulletIconLight as UserTieHairMulletIconLightDuotone, UserTieHairMulletIconRegular as UserTieHairMulletIconRegularDuotone, UserTieHairMulletIconThin as UserTieHairMulletIconThinDuotone } from "../static/duotone/u.js";
import { UserTieHairMulletIconLight as UserTieHairMulletIconLightSharp, UserTieHairMulletIconRegular as UserTieHairMulletIconRegularSharp, UserTieHairMulletIconSolid as UserTieHairMulletIconSolidSharp, UserTieHairMulletIconThin as UserTieHairMulletIconThinSharp } from "../static/sharp/u.js";
import { UserTieHairMulletIconLight as UserTieHairMulletIconLightSharpDuotone, UserTieHairMulletIconRegular as UserTieHairMulletIconRegularSharpDuotone, UserTieHairMulletIconSolid as UserTieHairMulletIconSolidSharpDuotone, UserTieHairMulletIconThin as UserTieHairMulletIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserTieHairMulletIconLightClassic,
    "regular": UserTieHairMulletIconRegularClassic,
    "solid": UserTieHairMulletIconSolidClassic,
    "thin": UserTieHairMulletIconThinClassic,
  },
  "duotone": {
    "default": UserTieHairMulletIconDefaultDuotone,
    "light": UserTieHairMulletIconLightDuotone,
    "regular": UserTieHairMulletIconRegularDuotone,
    "thin": UserTieHairMulletIconThinDuotone,
  },
  "sharp": {
    "light": UserTieHairMulletIconLightSharp,
    "regular": UserTieHairMulletIconRegularSharp,
    "solid": UserTieHairMulletIconSolidSharp,
    "thin": UserTieHairMulletIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserTieHairMulletIconLightSharpDuotone,
    "regular": UserTieHairMulletIconRegularSharpDuotone,
    "solid": UserTieHairMulletIconSolidSharpDuotone,
    "thin": UserTieHairMulletIconThinSharpDuotone,
  },
};

export const UserTieHairMulletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

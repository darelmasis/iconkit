import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserDoctorHairMulletIconLight as UserDoctorHairMulletIconLightClassic, UserDoctorHairMulletIconRegular as UserDoctorHairMulletIconRegularClassic, UserDoctorHairMulletIconSolid as UserDoctorHairMulletIconSolidClassic, UserDoctorHairMulletIconThin as UserDoctorHairMulletIconThinClassic } from "../static/classic/u.js";
import { UserDoctorHairMulletIconDefault as UserDoctorHairMulletIconDefaultDuotone, UserDoctorHairMulletIconLight as UserDoctorHairMulletIconLightDuotone, UserDoctorHairMulletIconRegular as UserDoctorHairMulletIconRegularDuotone, UserDoctorHairMulletIconThin as UserDoctorHairMulletIconThinDuotone } from "../static/duotone/u.js";
import { UserDoctorHairMulletIconLight as UserDoctorHairMulletIconLightSharp, UserDoctorHairMulletIconRegular as UserDoctorHairMulletIconRegularSharp, UserDoctorHairMulletIconSolid as UserDoctorHairMulletIconSolidSharp, UserDoctorHairMulletIconThin as UserDoctorHairMulletIconThinSharp } from "../static/sharp/u.js";
import { UserDoctorHairMulletIconLight as UserDoctorHairMulletIconLightSharpDuotone, UserDoctorHairMulletIconRegular as UserDoctorHairMulletIconRegularSharpDuotone, UserDoctorHairMulletIconSolid as UserDoctorHairMulletIconSolidSharpDuotone, UserDoctorHairMulletIconThin as UserDoctorHairMulletIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserDoctorHairMulletIconLightClassic,
    "regular": UserDoctorHairMulletIconRegularClassic,
    "solid": UserDoctorHairMulletIconSolidClassic,
    "thin": UserDoctorHairMulletIconThinClassic,
  },
  "duotone": {
    "default": UserDoctorHairMulletIconDefaultDuotone,
    "light": UserDoctorHairMulletIconLightDuotone,
    "regular": UserDoctorHairMulletIconRegularDuotone,
    "thin": UserDoctorHairMulletIconThinDuotone,
  },
  "sharp": {
    "light": UserDoctorHairMulletIconLightSharp,
    "regular": UserDoctorHairMulletIconRegularSharp,
    "solid": UserDoctorHairMulletIconSolidSharp,
    "thin": UserDoctorHairMulletIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserDoctorHairMulletIconLightSharpDuotone,
    "regular": UserDoctorHairMulletIconRegularSharpDuotone,
    "solid": UserDoctorHairMulletIconSolidSharpDuotone,
    "thin": UserDoctorHairMulletIconThinSharpDuotone,
  },
};

export const UserDoctorHairMulletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

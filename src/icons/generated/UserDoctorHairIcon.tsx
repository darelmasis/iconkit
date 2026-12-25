import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserDoctorHairIconLight as UserDoctorHairIconLightClassic, UserDoctorHairIconRegular as UserDoctorHairIconRegularClassic, UserDoctorHairIconSolid as UserDoctorHairIconSolidClassic, UserDoctorHairIconThin as UserDoctorHairIconThinClassic } from "../static/classic/u.js";
import { UserDoctorHairIconDefault as UserDoctorHairIconDefaultDuotone, UserDoctorHairIconLight as UserDoctorHairIconLightDuotone, UserDoctorHairIconRegular as UserDoctorHairIconRegularDuotone, UserDoctorHairIconThin as UserDoctorHairIconThinDuotone } from "../static/duotone/u.js";
import { UserDoctorHairIconLight as UserDoctorHairIconLightSharp, UserDoctorHairIconRegular as UserDoctorHairIconRegularSharp, UserDoctorHairIconSolid as UserDoctorHairIconSolidSharp, UserDoctorHairIconThin as UserDoctorHairIconThinSharp } from "../static/sharp/u.js";
import { UserDoctorHairIconLight as UserDoctorHairIconLightSharpDuotone, UserDoctorHairIconRegular as UserDoctorHairIconRegularSharpDuotone, UserDoctorHairIconSolid as UserDoctorHairIconSolidSharpDuotone, UserDoctorHairIconThin as UserDoctorHairIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserDoctorHairIconLightClassic,
    "regular": UserDoctorHairIconRegularClassic,
    "solid": UserDoctorHairIconSolidClassic,
    "thin": UserDoctorHairIconThinClassic,
  },
  "duotone": {
    "default": UserDoctorHairIconDefaultDuotone,
    "light": UserDoctorHairIconLightDuotone,
    "regular": UserDoctorHairIconRegularDuotone,
    "thin": UserDoctorHairIconThinDuotone,
  },
  "sharp": {
    "light": UserDoctorHairIconLightSharp,
    "regular": UserDoctorHairIconRegularSharp,
    "solid": UserDoctorHairIconSolidSharp,
    "thin": UserDoctorHairIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserDoctorHairIconLightSharpDuotone,
    "regular": UserDoctorHairIconRegularSharpDuotone,
    "solid": UserDoctorHairIconSolidSharpDuotone,
    "thin": UserDoctorHairIconThinSharpDuotone,
  },
};

export const UserDoctorHairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserDoctorHairLongIconLight as UserDoctorHairLongIconLightClassic, UserDoctorHairLongIconRegular as UserDoctorHairLongIconRegularClassic, UserDoctorHairLongIconSolid as UserDoctorHairLongIconSolidClassic, UserDoctorHairLongIconThin as UserDoctorHairLongIconThinClassic } from "../static/classic/u.js";
import { UserDoctorHairLongIconDefault as UserDoctorHairLongIconDefaultDuotone, UserDoctorHairLongIconLight as UserDoctorHairLongIconLightDuotone, UserDoctorHairLongIconRegular as UserDoctorHairLongIconRegularDuotone, UserDoctorHairLongIconThin as UserDoctorHairLongIconThinDuotone } from "../static/duotone/u.js";
import { UserDoctorHairLongIconLight as UserDoctorHairLongIconLightSharp, UserDoctorHairLongIconRegular as UserDoctorHairLongIconRegularSharp, UserDoctorHairLongIconSolid as UserDoctorHairLongIconSolidSharp, UserDoctorHairLongIconThin as UserDoctorHairLongIconThinSharp } from "../static/sharp/u.js";
import { UserDoctorHairLongIconLight as UserDoctorHairLongIconLightSharpDuotone, UserDoctorHairLongIconRegular as UserDoctorHairLongIconRegularSharpDuotone, UserDoctorHairLongIconSolid as UserDoctorHairLongIconSolidSharpDuotone, UserDoctorHairLongIconThin as UserDoctorHairLongIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserDoctorHairLongIconLightClassic,
    "regular": UserDoctorHairLongIconRegularClassic,
    "solid": UserDoctorHairLongIconSolidClassic,
    "thin": UserDoctorHairLongIconThinClassic,
  },
  "duotone": {
    "default": UserDoctorHairLongIconDefaultDuotone,
    "light": UserDoctorHairLongIconLightDuotone,
    "regular": UserDoctorHairLongIconRegularDuotone,
    "thin": UserDoctorHairLongIconThinDuotone,
  },
  "sharp": {
    "light": UserDoctorHairLongIconLightSharp,
    "regular": UserDoctorHairLongIconRegularSharp,
    "solid": UserDoctorHairLongIconSolidSharp,
    "thin": UserDoctorHairLongIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserDoctorHairLongIconLightSharpDuotone,
    "regular": UserDoctorHairLongIconRegularSharpDuotone,
    "solid": UserDoctorHairLongIconSolidSharpDuotone,
    "thin": UserDoctorHairLongIconThinSharpDuotone,
  },
};

export const UserDoctorHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserDoctorIconLight as UserDoctorIconLightClassic, UserDoctorIconRegular as UserDoctorIconRegularClassic, UserDoctorIconSolid as UserDoctorIconSolidClassic, UserDoctorIconThin as UserDoctorIconThinClassic } from "../static/classic/u.js";
import { UserDoctorIconDefault as UserDoctorIconDefaultDuotone, UserDoctorIconLight as UserDoctorIconLightDuotone, UserDoctorIconRegular as UserDoctorIconRegularDuotone, UserDoctorIconThin as UserDoctorIconThinDuotone } from "../static/duotone/u.js";
import { UserDoctorIconLight as UserDoctorIconLightSharp, UserDoctorIconRegular as UserDoctorIconRegularSharp, UserDoctorIconSolid as UserDoctorIconSolidSharp, UserDoctorIconThin as UserDoctorIconThinSharp } from "../static/sharp/u.js";
import { UserDoctorIconLight as UserDoctorIconLightSharpDuotone, UserDoctorIconRegular as UserDoctorIconRegularSharpDuotone, UserDoctorIconSolid as UserDoctorIconSolidSharpDuotone, UserDoctorIconThin as UserDoctorIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserDoctorIconLightClassic,
    "regular": UserDoctorIconRegularClassic,
    "solid": UserDoctorIconSolidClassic,
    "thin": UserDoctorIconThinClassic,
  },
  "duotone": {
    "default": UserDoctorIconDefaultDuotone,
    "light": UserDoctorIconLightDuotone,
    "regular": UserDoctorIconRegularDuotone,
    "thin": UserDoctorIconThinDuotone,
  },
  "sharp": {
    "light": UserDoctorIconLightSharp,
    "regular": UserDoctorIconRegularSharp,
    "solid": UserDoctorIconSolidSharp,
    "thin": UserDoctorIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserDoctorIconLightSharpDuotone,
    "regular": UserDoctorIconRegularSharpDuotone,
    "solid": UserDoctorIconSolidSharpDuotone,
    "thin": UserDoctorIconThinSharpDuotone,
  },
};

export const UserDoctorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

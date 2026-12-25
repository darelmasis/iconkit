import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserDoctorMessageIconLight as UserDoctorMessageIconLightClassic, UserDoctorMessageIconRegular as UserDoctorMessageIconRegularClassic, UserDoctorMessageIconSolid as UserDoctorMessageIconSolidClassic, UserDoctorMessageIconThin as UserDoctorMessageIconThinClassic } from "../static/classic/u.js";
import { UserDoctorMessageIconDefault as UserDoctorMessageIconDefaultDuotone, UserDoctorMessageIconLight as UserDoctorMessageIconLightDuotone, UserDoctorMessageIconRegular as UserDoctorMessageIconRegularDuotone, UserDoctorMessageIconThin as UserDoctorMessageIconThinDuotone } from "../static/duotone/u.js";
import { UserDoctorMessageIconLight as UserDoctorMessageIconLightSharp, UserDoctorMessageIconRegular as UserDoctorMessageIconRegularSharp, UserDoctorMessageIconSolid as UserDoctorMessageIconSolidSharp, UserDoctorMessageIconThin as UserDoctorMessageIconThinSharp } from "../static/sharp/u.js";
import { UserDoctorMessageIconLight as UserDoctorMessageIconLightSharpDuotone, UserDoctorMessageIconRegular as UserDoctorMessageIconRegularSharpDuotone, UserDoctorMessageIconSolid as UserDoctorMessageIconSolidSharpDuotone, UserDoctorMessageIconThin as UserDoctorMessageIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserDoctorMessageIconLightClassic,
    "regular": UserDoctorMessageIconRegularClassic,
    "solid": UserDoctorMessageIconSolidClassic,
    "thin": UserDoctorMessageIconThinClassic,
  },
  "duotone": {
    "default": UserDoctorMessageIconDefaultDuotone,
    "light": UserDoctorMessageIconLightDuotone,
    "regular": UserDoctorMessageIconRegularDuotone,
    "thin": UserDoctorMessageIconThinDuotone,
  },
  "sharp": {
    "light": UserDoctorMessageIconLightSharp,
    "regular": UserDoctorMessageIconRegularSharp,
    "solid": UserDoctorMessageIconSolidSharp,
    "thin": UserDoctorMessageIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserDoctorMessageIconLightSharpDuotone,
    "regular": UserDoctorMessageIconRegularSharpDuotone,
    "solid": UserDoctorMessageIconSolidSharpDuotone,
    "thin": UserDoctorMessageIconThinSharpDuotone,
  },
};

export const UserDoctorMessageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

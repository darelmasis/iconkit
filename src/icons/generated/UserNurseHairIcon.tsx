import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserNurseHairIconLight as UserNurseHairIconLightClassic, UserNurseHairIconRegular as UserNurseHairIconRegularClassic, UserNurseHairIconSolid as UserNurseHairIconSolidClassic, UserNurseHairIconThin as UserNurseHairIconThinClassic } from "../static/classic/u.js";
import { UserNurseHairIconDefault as UserNurseHairIconDefaultDuotone, UserNurseHairIconLight as UserNurseHairIconLightDuotone, UserNurseHairIconRegular as UserNurseHairIconRegularDuotone, UserNurseHairIconThin as UserNurseHairIconThinDuotone } from "../static/duotone/u.js";
import { UserNurseHairIconLight as UserNurseHairIconLightSharp, UserNurseHairIconRegular as UserNurseHairIconRegularSharp, UserNurseHairIconSolid as UserNurseHairIconSolidSharp, UserNurseHairIconThin as UserNurseHairIconThinSharp } from "../static/sharp/u.js";
import { UserNurseHairIconLight as UserNurseHairIconLightSharpDuotone, UserNurseHairIconRegular as UserNurseHairIconRegularSharpDuotone, UserNurseHairIconSolid as UserNurseHairIconSolidSharpDuotone, UserNurseHairIconThin as UserNurseHairIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserNurseHairIconLightClassic,
    "regular": UserNurseHairIconRegularClassic,
    "solid": UserNurseHairIconSolidClassic,
    "thin": UserNurseHairIconThinClassic,
  },
  "duotone": {
    "default": UserNurseHairIconDefaultDuotone,
    "light": UserNurseHairIconLightDuotone,
    "regular": UserNurseHairIconRegularDuotone,
    "thin": UserNurseHairIconThinDuotone,
  },
  "sharp": {
    "light": UserNurseHairIconLightSharp,
    "regular": UserNurseHairIconRegularSharp,
    "solid": UserNurseHairIconSolidSharp,
    "thin": UserNurseHairIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserNurseHairIconLightSharpDuotone,
    "regular": UserNurseHairIconRegularSharpDuotone,
    "solid": UserNurseHairIconSolidSharpDuotone,
    "thin": UserNurseHairIconThinSharpDuotone,
  },
};

export const UserNurseHairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserNurseHairLongIconLight as UserNurseHairLongIconLightClassic, UserNurseHairLongIconRegular as UserNurseHairLongIconRegularClassic, UserNurseHairLongIconSolid as UserNurseHairLongIconSolidClassic, UserNurseHairLongIconThin as UserNurseHairLongIconThinClassic } from "../static/classic/u.js";
import { UserNurseHairLongIconDefault as UserNurseHairLongIconDefaultDuotone, UserNurseHairLongIconLight as UserNurseHairLongIconLightDuotone, UserNurseHairLongIconRegular as UserNurseHairLongIconRegularDuotone, UserNurseHairLongIconThin as UserNurseHairLongIconThinDuotone } from "../static/duotone/u.js";
import { UserNurseHairLongIconLight as UserNurseHairLongIconLightSharp, UserNurseHairLongIconRegular as UserNurseHairLongIconRegularSharp, UserNurseHairLongIconSolid as UserNurseHairLongIconSolidSharp, UserNurseHairLongIconThin as UserNurseHairLongIconThinSharp } from "../static/sharp/u.js";
import { UserNurseHairLongIconLight as UserNurseHairLongIconLightSharpDuotone, UserNurseHairLongIconRegular as UserNurseHairLongIconRegularSharpDuotone, UserNurseHairLongIconSolid as UserNurseHairLongIconSolidSharpDuotone, UserNurseHairLongIconThin as UserNurseHairLongIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserNurseHairLongIconLightClassic,
    "regular": UserNurseHairLongIconRegularClassic,
    "solid": UserNurseHairLongIconSolidClassic,
    "thin": UserNurseHairLongIconThinClassic,
  },
  "duotone": {
    "default": UserNurseHairLongIconDefaultDuotone,
    "light": UserNurseHairLongIconLightDuotone,
    "regular": UserNurseHairLongIconRegularDuotone,
    "thin": UserNurseHairLongIconThinDuotone,
  },
  "sharp": {
    "light": UserNurseHairLongIconLightSharp,
    "regular": UserNurseHairLongIconRegularSharp,
    "solid": UserNurseHairLongIconSolidSharp,
    "thin": UserNurseHairLongIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserNurseHairLongIconLightSharpDuotone,
    "regular": UserNurseHairLongIconRegularSharpDuotone,
    "solid": UserNurseHairLongIconSolidSharpDuotone,
    "thin": UserNurseHairLongIconThinSharpDuotone,
  },
};

export const UserNurseHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

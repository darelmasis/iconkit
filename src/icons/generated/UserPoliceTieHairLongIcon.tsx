import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserPoliceTieHairLongIconLight as UserPoliceTieHairLongIconLightClassic, UserPoliceTieHairLongIconRegular as UserPoliceTieHairLongIconRegularClassic, UserPoliceTieHairLongIconSolid as UserPoliceTieHairLongIconSolidClassic, UserPoliceTieHairLongIconThin as UserPoliceTieHairLongIconThinClassic } from "../static/classic/u.js";
import { UserPoliceTieHairLongIconDefault as UserPoliceTieHairLongIconDefaultDuotone, UserPoliceTieHairLongIconLight as UserPoliceTieHairLongIconLightDuotone, UserPoliceTieHairLongIconRegular as UserPoliceTieHairLongIconRegularDuotone, UserPoliceTieHairLongIconThin as UserPoliceTieHairLongIconThinDuotone } from "../static/duotone/u.js";
import { UserPoliceTieHairLongIconLight as UserPoliceTieHairLongIconLightSharp, UserPoliceTieHairLongIconRegular as UserPoliceTieHairLongIconRegularSharp, UserPoliceTieHairLongIconSolid as UserPoliceTieHairLongIconSolidSharp, UserPoliceTieHairLongIconThin as UserPoliceTieHairLongIconThinSharp } from "../static/sharp/u.js";
import { UserPoliceTieHairLongIconLight as UserPoliceTieHairLongIconLightSharpDuotone, UserPoliceTieHairLongIconRegular as UserPoliceTieHairLongIconRegularSharpDuotone, UserPoliceTieHairLongIconSolid as UserPoliceTieHairLongIconSolidSharpDuotone, UserPoliceTieHairLongIconThin as UserPoliceTieHairLongIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserPoliceTieHairLongIconLightClassic,
    "regular": UserPoliceTieHairLongIconRegularClassic,
    "solid": UserPoliceTieHairLongIconSolidClassic,
    "thin": UserPoliceTieHairLongIconThinClassic,
  },
  "duotone": {
    "default": UserPoliceTieHairLongIconDefaultDuotone,
    "light": UserPoliceTieHairLongIconLightDuotone,
    "regular": UserPoliceTieHairLongIconRegularDuotone,
    "thin": UserPoliceTieHairLongIconThinDuotone,
  },
  "sharp": {
    "light": UserPoliceTieHairLongIconLightSharp,
    "regular": UserPoliceTieHairLongIconRegularSharp,
    "solid": UserPoliceTieHairLongIconSolidSharp,
    "thin": UserPoliceTieHairLongIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserPoliceTieHairLongIconLightSharpDuotone,
    "regular": UserPoliceTieHairLongIconRegularSharpDuotone,
    "solid": UserPoliceTieHairLongIconSolidSharpDuotone,
    "thin": UserPoliceTieHairLongIconThinSharpDuotone,
  },
};

export const UserPoliceTieHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

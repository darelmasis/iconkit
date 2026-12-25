import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserTieHairLongIconLight as UserTieHairLongIconLightClassic, UserTieHairLongIconRegular as UserTieHairLongIconRegularClassic, UserTieHairLongIconSolid as UserTieHairLongIconSolidClassic, UserTieHairLongIconThin as UserTieHairLongIconThinClassic } from "../static/classic/u.js";
import { UserTieHairLongIconDefault as UserTieHairLongIconDefaultDuotone, UserTieHairLongIconLight as UserTieHairLongIconLightDuotone, UserTieHairLongIconRegular as UserTieHairLongIconRegularDuotone, UserTieHairLongIconThin as UserTieHairLongIconThinDuotone } from "../static/duotone/u.js";
import { UserTieHairLongIconLight as UserTieHairLongIconLightSharp, UserTieHairLongIconRegular as UserTieHairLongIconRegularSharp, UserTieHairLongIconSolid as UserTieHairLongIconSolidSharp, UserTieHairLongIconThin as UserTieHairLongIconThinSharp } from "../static/sharp/u.js";
import { UserTieHairLongIconLight as UserTieHairLongIconLightSharpDuotone, UserTieHairLongIconRegular as UserTieHairLongIconRegularSharpDuotone, UserTieHairLongIconSolid as UserTieHairLongIconSolidSharpDuotone, UserTieHairLongIconThin as UserTieHairLongIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserTieHairLongIconLightClassic,
    "regular": UserTieHairLongIconRegularClassic,
    "solid": UserTieHairLongIconSolidClassic,
    "thin": UserTieHairLongIconThinClassic,
  },
  "duotone": {
    "default": UserTieHairLongIconDefaultDuotone,
    "light": UserTieHairLongIconLightDuotone,
    "regular": UserTieHairLongIconRegularDuotone,
    "thin": UserTieHairLongIconThinDuotone,
  },
  "sharp": {
    "light": UserTieHairLongIconLightSharp,
    "regular": UserTieHairLongIconRegularSharp,
    "solid": UserTieHairLongIconSolidSharp,
    "thin": UserTieHairLongIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserTieHairLongIconLightSharpDuotone,
    "regular": UserTieHairLongIconRegularSharpDuotone,
    "solid": UserTieHairLongIconSolidSharpDuotone,
    "thin": UserTieHairLongIconThinSharpDuotone,
  },
};

export const UserTieHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

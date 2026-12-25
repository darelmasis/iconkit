import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserChefHairLongIconLight as UserChefHairLongIconLightClassic, UserChefHairLongIconRegular as UserChefHairLongIconRegularClassic, UserChefHairLongIconSolid as UserChefHairLongIconSolidClassic, UserChefHairLongIconThin as UserChefHairLongIconThinClassic } from "../static/classic/u.js";
import { UserChefHairLongIconDefault as UserChefHairLongIconDefaultDuotone, UserChefHairLongIconLight as UserChefHairLongIconLightDuotone, UserChefHairLongIconRegular as UserChefHairLongIconRegularDuotone, UserChefHairLongIconThin as UserChefHairLongIconThinDuotone } from "../static/duotone/u.js";
import { UserChefHairLongIconLight as UserChefHairLongIconLightSharp, UserChefHairLongIconRegular as UserChefHairLongIconRegularSharp, UserChefHairLongIconSolid as UserChefHairLongIconSolidSharp, UserChefHairLongIconThin as UserChefHairLongIconThinSharp } from "../static/sharp/u.js";
import { UserChefHairLongIconLight as UserChefHairLongIconLightSharpDuotone, UserChefHairLongIconRegular as UserChefHairLongIconRegularSharpDuotone, UserChefHairLongIconSolid as UserChefHairLongIconSolidSharpDuotone, UserChefHairLongIconThin as UserChefHairLongIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserChefHairLongIconLightClassic,
    "regular": UserChefHairLongIconRegularClassic,
    "solid": UserChefHairLongIconSolidClassic,
    "thin": UserChefHairLongIconThinClassic,
  },
  "duotone": {
    "default": UserChefHairLongIconDefaultDuotone,
    "light": UserChefHairLongIconLightDuotone,
    "regular": UserChefHairLongIconRegularDuotone,
    "thin": UserChefHairLongIconThinDuotone,
  },
  "sharp": {
    "light": UserChefHairLongIconLightSharp,
    "regular": UserChefHairLongIconRegularSharp,
    "solid": UserChefHairLongIconSolidSharp,
    "thin": UserChefHairLongIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserChefHairLongIconLightSharpDuotone,
    "regular": UserChefHairLongIconRegularSharpDuotone,
    "solid": UserChefHairLongIconSolidSharpDuotone,
    "thin": UserChefHairLongIconThinSharpDuotone,
  },
};

export const UserChefHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

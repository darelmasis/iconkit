import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserCowboyIconLight as UserCowboyIconLightClassic, UserCowboyIconRegular as UserCowboyIconRegularClassic, UserCowboyIconSolid as UserCowboyIconSolidClassic, UserCowboyIconThin as UserCowboyIconThinClassic } from "../static/classic/u.js";
import { UserCowboyIconDefault as UserCowboyIconDefaultDuotone, UserCowboyIconLight as UserCowboyIconLightDuotone, UserCowboyIconRegular as UserCowboyIconRegularDuotone, UserCowboyIconThin as UserCowboyIconThinDuotone } from "../static/duotone/u.js";
import { UserCowboyIconLight as UserCowboyIconLightSharp, UserCowboyIconRegular as UserCowboyIconRegularSharp, UserCowboyIconSolid as UserCowboyIconSolidSharp, UserCowboyIconThin as UserCowboyIconThinSharp } from "../static/sharp/u.js";
import { UserCowboyIconLight as UserCowboyIconLightSharpDuotone, UserCowboyIconRegular as UserCowboyIconRegularSharpDuotone, UserCowboyIconSolid as UserCowboyIconSolidSharpDuotone, UserCowboyIconThin as UserCowboyIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserCowboyIconLightClassic,
    "regular": UserCowboyIconRegularClassic,
    "solid": UserCowboyIconSolidClassic,
    "thin": UserCowboyIconThinClassic,
  },
  "duotone": {
    "default": UserCowboyIconDefaultDuotone,
    "light": UserCowboyIconLightDuotone,
    "regular": UserCowboyIconRegularDuotone,
    "thin": UserCowboyIconThinDuotone,
  },
  "sharp": {
    "light": UserCowboyIconLightSharp,
    "regular": UserCowboyIconRegularSharp,
    "solid": UserCowboyIconSolidSharp,
    "thin": UserCowboyIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserCowboyIconLightSharpDuotone,
    "regular": UserCowboyIconRegularSharpDuotone,
    "solid": UserCowboyIconSolidSharpDuotone,
    "thin": UserCowboyIconThinSharpDuotone,
  },
};

export const UserCowboyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

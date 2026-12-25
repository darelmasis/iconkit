import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserBountyHunterIconLight as UserBountyHunterIconLightClassic, UserBountyHunterIconRegular as UserBountyHunterIconRegularClassic, UserBountyHunterIconSolid as UserBountyHunterIconSolidClassic, UserBountyHunterIconThin as UserBountyHunterIconThinClassic } from "../static/classic/u.js";
import { UserBountyHunterIconDefault as UserBountyHunterIconDefaultDuotone, UserBountyHunterIconLight as UserBountyHunterIconLightDuotone, UserBountyHunterIconRegular as UserBountyHunterIconRegularDuotone, UserBountyHunterIconThin as UserBountyHunterIconThinDuotone } from "../static/duotone/u.js";
import { UserBountyHunterIconLight as UserBountyHunterIconLightSharp, UserBountyHunterIconRegular as UserBountyHunterIconRegularSharp, UserBountyHunterIconSolid as UserBountyHunterIconSolidSharp, UserBountyHunterIconThin as UserBountyHunterIconThinSharp } from "../static/sharp/u.js";
import { UserBountyHunterIconLight as UserBountyHunterIconLightSharpDuotone, UserBountyHunterIconRegular as UserBountyHunterIconRegularSharpDuotone, UserBountyHunterIconSolid as UserBountyHunterIconSolidSharpDuotone, UserBountyHunterIconThin as UserBountyHunterIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserBountyHunterIconLightClassic,
    "regular": UserBountyHunterIconRegularClassic,
    "solid": UserBountyHunterIconSolidClassic,
    "thin": UserBountyHunterIconThinClassic,
  },
  "duotone": {
    "default": UserBountyHunterIconDefaultDuotone,
    "light": UserBountyHunterIconLightDuotone,
    "regular": UserBountyHunterIconRegularDuotone,
    "thin": UserBountyHunterIconThinDuotone,
  },
  "sharp": {
    "light": UserBountyHunterIconLightSharp,
    "regular": UserBountyHunterIconRegularSharp,
    "solid": UserBountyHunterIconSolidSharp,
    "thin": UserBountyHunterIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserBountyHunterIconLightSharpDuotone,
    "regular": UserBountyHunterIconRegularSharpDuotone,
    "solid": UserBountyHunterIconSolidSharpDuotone,
    "thin": UserBountyHunterIconThinSharpDuotone,
  },
};

export const UserBountyHunterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

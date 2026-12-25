import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserHatTieIconLight as UserHatTieIconLightClassic, UserHatTieIconRegular as UserHatTieIconRegularClassic, UserHatTieIconSolid as UserHatTieIconSolidClassic, UserHatTieIconThin as UserHatTieIconThinClassic } from "../static/classic/u.js";
import { UserHatTieIconDefault as UserHatTieIconDefaultDuotone, UserHatTieIconLight as UserHatTieIconLightDuotone, UserHatTieIconRegular as UserHatTieIconRegularDuotone, UserHatTieIconThin as UserHatTieIconThinDuotone } from "../static/duotone/u.js";
import { UserHatTieIconLight as UserHatTieIconLightSharp, UserHatTieIconRegular as UserHatTieIconRegularSharp, UserHatTieIconSolid as UserHatTieIconSolidSharp, UserHatTieIconThin as UserHatTieIconThinSharp } from "../static/sharp/u.js";
import { UserHatTieIconLight as UserHatTieIconLightSharpDuotone, UserHatTieIconRegular as UserHatTieIconRegularSharpDuotone, UserHatTieIconSolid as UserHatTieIconSolidSharpDuotone, UserHatTieIconThin as UserHatTieIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserHatTieIconLightClassic,
    "regular": UserHatTieIconRegularClassic,
    "solid": UserHatTieIconSolidClassic,
    "thin": UserHatTieIconThinClassic,
  },
  "duotone": {
    "default": UserHatTieIconDefaultDuotone,
    "light": UserHatTieIconLightDuotone,
    "regular": UserHatTieIconRegularDuotone,
    "thin": UserHatTieIconThinDuotone,
  },
  "sharp": {
    "light": UserHatTieIconLightSharp,
    "regular": UserHatTieIconRegularSharp,
    "solid": UserHatTieIconSolidSharp,
    "thin": UserHatTieIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserHatTieIconLightSharpDuotone,
    "regular": UserHatTieIconRegularSharpDuotone,
    "solid": UserHatTieIconSolidSharpDuotone,
    "thin": UserHatTieIconThinSharpDuotone,
  },
};

export const UserHatTieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

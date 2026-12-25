import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserHairBunsIconLight as UserHairBunsIconLightClassic, UserHairBunsIconRegular as UserHairBunsIconRegularClassic, UserHairBunsIconSolid as UserHairBunsIconSolidClassic, UserHairBunsIconThin as UserHairBunsIconThinClassic } from "../static/classic/u.js";
import { UserHairBunsIconDefault as UserHairBunsIconDefaultDuotone, UserHairBunsIconLight as UserHairBunsIconLightDuotone, UserHairBunsIconRegular as UserHairBunsIconRegularDuotone, UserHairBunsIconThin as UserHairBunsIconThinDuotone } from "../static/duotone/u.js";
import { UserHairBunsIconLight as UserHairBunsIconLightSharp, UserHairBunsIconRegular as UserHairBunsIconRegularSharp, UserHairBunsIconSolid as UserHairBunsIconSolidSharp, UserHairBunsIconThin as UserHairBunsIconThinSharp } from "../static/sharp/u.js";
import { UserHairBunsIconLight as UserHairBunsIconLightSharpDuotone, UserHairBunsIconRegular as UserHairBunsIconRegularSharpDuotone, UserHairBunsIconSolid as UserHairBunsIconSolidSharpDuotone, UserHairBunsIconThin as UserHairBunsIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserHairBunsIconLightClassic,
    "regular": UserHairBunsIconRegularClassic,
    "solid": UserHairBunsIconSolidClassic,
    "thin": UserHairBunsIconThinClassic,
  },
  "duotone": {
    "default": UserHairBunsIconDefaultDuotone,
    "light": UserHairBunsIconLightDuotone,
    "regular": UserHairBunsIconRegularDuotone,
    "thin": UserHairBunsIconThinDuotone,
  },
  "sharp": {
    "light": UserHairBunsIconLightSharp,
    "regular": UserHairBunsIconRegularSharp,
    "solid": UserHairBunsIconSolidSharp,
    "thin": UserHairBunsIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserHairBunsIconLightSharpDuotone,
    "regular": UserHairBunsIconRegularSharpDuotone,
    "solid": UserHairBunsIconSolidSharpDuotone,
    "thin": UserHairBunsIconThinSharpDuotone,
  },
};

export const UserHairBunsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserCircleMinusIconLight as UserCircleMinusIconLightClassic, UserCircleMinusIconRegular as UserCircleMinusIconRegularClassic, UserCircleMinusIconSolid as UserCircleMinusIconSolidClassic, UserCircleMinusIconThin as UserCircleMinusIconThinClassic } from "../static/classic/u.js";
import { UserCircleMinusIconDefault as UserCircleMinusIconDefaultDuotone, UserCircleMinusIconLight as UserCircleMinusIconLightDuotone, UserCircleMinusIconRegular as UserCircleMinusIconRegularDuotone, UserCircleMinusIconThin as UserCircleMinusIconThinDuotone } from "../static/duotone/u.js";
import { UserCircleMinusIconLight as UserCircleMinusIconLightSharp, UserCircleMinusIconRegular as UserCircleMinusIconRegularSharp, UserCircleMinusIconSolid as UserCircleMinusIconSolidSharp, UserCircleMinusIconThin as UserCircleMinusIconThinSharp } from "../static/sharp/u.js";
import { UserCircleMinusIconLight as UserCircleMinusIconLightSharpDuotone, UserCircleMinusIconRegular as UserCircleMinusIconRegularSharpDuotone, UserCircleMinusIconSolid as UserCircleMinusIconSolidSharpDuotone, UserCircleMinusIconThin as UserCircleMinusIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserCircleMinusIconLightClassic,
    "regular": UserCircleMinusIconRegularClassic,
    "solid": UserCircleMinusIconSolidClassic,
    "thin": UserCircleMinusIconThinClassic,
  },
  "duotone": {
    "default": UserCircleMinusIconDefaultDuotone,
    "light": UserCircleMinusIconLightDuotone,
    "regular": UserCircleMinusIconRegularDuotone,
    "thin": UserCircleMinusIconThinDuotone,
  },
  "sharp": {
    "light": UserCircleMinusIconLightSharp,
    "regular": UserCircleMinusIconRegularSharp,
    "solid": UserCircleMinusIconSolidSharp,
    "thin": UserCircleMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserCircleMinusIconLightSharpDuotone,
    "regular": UserCircleMinusIconRegularSharpDuotone,
    "solid": UserCircleMinusIconSolidSharpDuotone,
    "thin": UserCircleMinusIconThinSharpDuotone,
  },
};

export const UserCircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

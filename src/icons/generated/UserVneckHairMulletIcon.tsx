import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserVneckHairMulletIconLight as UserVneckHairMulletIconLightClassic, UserVneckHairMulletIconRegular as UserVneckHairMulletIconRegularClassic, UserVneckHairMulletIconSolid as UserVneckHairMulletIconSolidClassic, UserVneckHairMulletIconThin as UserVneckHairMulletIconThinClassic } from "../static/classic/u.js";
import { UserVneckHairMulletIconDefault as UserVneckHairMulletIconDefaultDuotone, UserVneckHairMulletIconLight as UserVneckHairMulletIconLightDuotone, UserVneckHairMulletIconRegular as UserVneckHairMulletIconRegularDuotone, UserVneckHairMulletIconThin as UserVneckHairMulletIconThinDuotone } from "../static/duotone/u.js";
import { UserVneckHairMulletIconLight as UserVneckHairMulletIconLightSharp, UserVneckHairMulletIconRegular as UserVneckHairMulletIconRegularSharp, UserVneckHairMulletIconSolid as UserVneckHairMulletIconSolidSharp, UserVneckHairMulletIconThin as UserVneckHairMulletIconThinSharp } from "../static/sharp/u.js";
import { UserVneckHairMulletIconLight as UserVneckHairMulletIconLightSharpDuotone, UserVneckHairMulletIconRegular as UserVneckHairMulletIconRegularSharpDuotone, UserVneckHairMulletIconSolid as UserVneckHairMulletIconSolidSharpDuotone, UserVneckHairMulletIconThin as UserVneckHairMulletIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserVneckHairMulletIconLightClassic,
    "regular": UserVneckHairMulletIconRegularClassic,
    "solid": UserVneckHairMulletIconSolidClassic,
    "thin": UserVneckHairMulletIconThinClassic,
  },
  "duotone": {
    "default": UserVneckHairMulletIconDefaultDuotone,
    "light": UserVneckHairMulletIconLightDuotone,
    "regular": UserVneckHairMulletIconRegularDuotone,
    "thin": UserVneckHairMulletIconThinDuotone,
  },
  "sharp": {
    "light": UserVneckHairMulletIconLightSharp,
    "regular": UserVneckHairMulletIconRegularSharp,
    "solid": UserVneckHairMulletIconSolidSharp,
    "thin": UserVneckHairMulletIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserVneckHairMulletIconLightSharpDuotone,
    "regular": UserVneckHairMulletIconRegularSharpDuotone,
    "solid": UserVneckHairMulletIconSolidSharpDuotone,
    "thin": UserVneckHairMulletIconThinSharpDuotone,
  },
};

export const UserVneckHairMulletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

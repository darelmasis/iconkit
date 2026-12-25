import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserVneckHairIconLight as UserVneckHairIconLightClassic, UserVneckHairIconRegular as UserVneckHairIconRegularClassic, UserVneckHairIconSolid as UserVneckHairIconSolidClassic, UserVneckHairIconThin as UserVneckHairIconThinClassic } from "../static/classic/u.js";
import { UserVneckHairIconDefault as UserVneckHairIconDefaultDuotone, UserVneckHairIconLight as UserVneckHairIconLightDuotone, UserVneckHairIconRegular as UserVneckHairIconRegularDuotone, UserVneckHairIconThin as UserVneckHairIconThinDuotone } from "../static/duotone/u.js";
import { UserVneckHairIconLight as UserVneckHairIconLightSharp, UserVneckHairIconRegular as UserVneckHairIconRegularSharp, UserVneckHairIconSolid as UserVneckHairIconSolidSharp, UserVneckHairIconThin as UserVneckHairIconThinSharp } from "../static/sharp/u.js";
import { UserVneckHairIconLight as UserVneckHairIconLightSharpDuotone, UserVneckHairIconRegular as UserVneckHairIconRegularSharpDuotone, UserVneckHairIconSolid as UserVneckHairIconSolidSharpDuotone, UserVneckHairIconThin as UserVneckHairIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserVneckHairIconLightClassic,
    "regular": UserVneckHairIconRegularClassic,
    "solid": UserVneckHairIconSolidClassic,
    "thin": UserVneckHairIconThinClassic,
  },
  "duotone": {
    "default": UserVneckHairIconDefaultDuotone,
    "light": UserVneckHairIconLightDuotone,
    "regular": UserVneckHairIconRegularDuotone,
    "thin": UserVneckHairIconThinDuotone,
  },
  "sharp": {
    "light": UserVneckHairIconLightSharp,
    "regular": UserVneckHairIconRegularSharp,
    "solid": UserVneckHairIconSolidSharp,
    "thin": UserVneckHairIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserVneckHairIconLightSharpDuotone,
    "regular": UserVneckHairIconRegularSharpDuotone,
    "solid": UserVneckHairIconSolidSharpDuotone,
    "thin": UserVneckHairIconThinSharpDuotone,
  },
};

export const UserVneckHairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

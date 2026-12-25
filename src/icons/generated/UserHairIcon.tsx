import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserHairIconLight as UserHairIconLightClassic, UserHairIconRegular as UserHairIconRegularClassic, UserHairIconSolid as UserHairIconSolidClassic, UserHairIconThin as UserHairIconThinClassic } from "../static/classic/u.js";
import { UserHairIconDefault as UserHairIconDefaultDuotone, UserHairIconLight as UserHairIconLightDuotone, UserHairIconRegular as UserHairIconRegularDuotone, UserHairIconThin as UserHairIconThinDuotone } from "../static/duotone/u.js";
import { UserHairIconLight as UserHairIconLightSharp, UserHairIconRegular as UserHairIconRegularSharp, UserHairIconSolid as UserHairIconSolidSharp, UserHairIconThin as UserHairIconThinSharp } from "../static/sharp/u.js";
import { UserHairIconLight as UserHairIconLightSharpDuotone, UserHairIconRegular as UserHairIconRegularSharpDuotone, UserHairIconSolid as UserHairIconSolidSharpDuotone, UserHairIconThin as UserHairIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserHairIconLightClassic,
    "regular": UserHairIconRegularClassic,
    "solid": UserHairIconSolidClassic,
    "thin": UserHairIconThinClassic,
  },
  "duotone": {
    "default": UserHairIconDefaultDuotone,
    "light": UserHairIconLightDuotone,
    "regular": UserHairIconRegularDuotone,
    "thin": UserHairIconThinDuotone,
  },
  "sharp": {
    "light": UserHairIconLightSharp,
    "regular": UserHairIconRegularSharp,
    "solid": UserHairIconSolidSharp,
    "thin": UserHairIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserHairIconLightSharpDuotone,
    "regular": UserHairIconRegularSharpDuotone,
    "solid": UserHairIconSolidSharpDuotone,
    "thin": UserHairIconThinSharpDuotone,
  },
};

export const UserHairIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

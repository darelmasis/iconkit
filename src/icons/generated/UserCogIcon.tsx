import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserCogIconLight as UserCogIconLightClassic, UserCogIconRegular as UserCogIconRegularClassic, UserCogIconSolid as UserCogIconSolidClassic, UserCogIconThin as UserCogIconThinClassic } from "../static/classic/u.js";
import { UserCogIconDefault as UserCogIconDefaultDuotone, UserCogIconLight as UserCogIconLightDuotone, UserCogIconRegular as UserCogIconRegularDuotone, UserCogIconThin as UserCogIconThinDuotone } from "../static/duotone/u.js";
import { UserCogIconLight as UserCogIconLightSharp, UserCogIconRegular as UserCogIconRegularSharp, UserCogIconSolid as UserCogIconSolidSharp, UserCogIconThin as UserCogIconThinSharp } from "../static/sharp/u.js";
import { UserCogIconLight as UserCogIconLightSharpDuotone, UserCogIconRegular as UserCogIconRegularSharpDuotone, UserCogIconSolid as UserCogIconSolidSharpDuotone, UserCogIconThin as UserCogIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserCogIconLightClassic,
    "regular": UserCogIconRegularClassic,
    "solid": UserCogIconSolidClassic,
    "thin": UserCogIconThinClassic,
  },
  "duotone": {
    "default": UserCogIconDefaultDuotone,
    "light": UserCogIconLightDuotone,
    "regular": UserCogIconRegularDuotone,
    "thin": UserCogIconThinDuotone,
  },
  "sharp": {
    "light": UserCogIconLightSharp,
    "regular": UserCogIconRegularSharp,
    "solid": UserCogIconSolidSharp,
    "thin": UserCogIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserCogIconLightSharpDuotone,
    "regular": UserCogIconRegularSharpDuotone,
    "solid": UserCogIconSolidSharpDuotone,
    "thin": UserCogIconThinSharpDuotone,
  },
};

export const UserCogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserAlienIconLight as UserAlienIconLightClassic, UserAlienIconRegular as UserAlienIconRegularClassic, UserAlienIconSolid as UserAlienIconSolidClassic, UserAlienIconThin as UserAlienIconThinClassic } from "../static/classic/u.js";
import { UserAlienIconDefault as UserAlienIconDefaultDuotone, UserAlienIconLight as UserAlienIconLightDuotone, UserAlienIconRegular as UserAlienIconRegularDuotone, UserAlienIconThin as UserAlienIconThinDuotone } from "../static/duotone/u.js";
import { UserAlienIconLight as UserAlienIconLightSharp, UserAlienIconRegular as UserAlienIconRegularSharp, UserAlienIconSolid as UserAlienIconSolidSharp, UserAlienIconThin as UserAlienIconThinSharp } from "../static/sharp/u.js";
import { UserAlienIconLight as UserAlienIconLightSharpDuotone, UserAlienIconRegular as UserAlienIconRegularSharpDuotone, UserAlienIconSolid as UserAlienIconSolidSharpDuotone, UserAlienIconThin as UserAlienIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserAlienIconLightClassic,
    "regular": UserAlienIconRegularClassic,
    "solid": UserAlienIconSolidClassic,
    "thin": UserAlienIconThinClassic,
  },
  "duotone": {
    "default": UserAlienIconDefaultDuotone,
    "light": UserAlienIconLightDuotone,
    "regular": UserAlienIconRegularDuotone,
    "thin": UserAlienIconThinDuotone,
  },
  "sharp": {
    "light": UserAlienIconLightSharp,
    "regular": UserAlienIconRegularSharp,
    "solid": UserAlienIconSolidSharp,
    "thin": UserAlienIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserAlienIconLightSharpDuotone,
    "regular": UserAlienIconRegularSharpDuotone,
    "solid": UserAlienIconSolidSharpDuotone,
    "thin": UserAlienIconThinSharpDuotone,
  },
};

export const UserAlienIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

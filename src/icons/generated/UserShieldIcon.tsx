import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserShieldIconLight as UserShieldIconLightClassic, UserShieldIconRegular as UserShieldIconRegularClassic, UserShieldIconSolid as UserShieldIconSolidClassic, UserShieldIconThin as UserShieldIconThinClassic } from "../static/classic/u.js";
import { UserShieldIconDefault as UserShieldIconDefaultDuotone, UserShieldIconLight as UserShieldIconLightDuotone, UserShieldIconRegular as UserShieldIconRegularDuotone, UserShieldIconThin as UserShieldIconThinDuotone } from "../static/duotone/u.js";
import { UserShieldIconLight as UserShieldIconLightSharp, UserShieldIconRegular as UserShieldIconRegularSharp, UserShieldIconSolid as UserShieldIconSolidSharp, UserShieldIconThin as UserShieldIconThinSharp } from "../static/sharp/u.js";
import { UserShieldIconLight as UserShieldIconLightSharpDuotone, UserShieldIconRegular as UserShieldIconRegularSharpDuotone, UserShieldIconSolid as UserShieldIconSolidSharpDuotone, UserShieldIconThin as UserShieldIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserShieldIconLightClassic,
    "regular": UserShieldIconRegularClassic,
    "solid": UserShieldIconSolidClassic,
    "thin": UserShieldIconThinClassic,
  },
  "duotone": {
    "default": UserShieldIconDefaultDuotone,
    "light": UserShieldIconLightDuotone,
    "regular": UserShieldIconRegularDuotone,
    "thin": UserShieldIconThinDuotone,
  },
  "sharp": {
    "light": UserShieldIconLightSharp,
    "regular": UserShieldIconRegularSharp,
    "solid": UserShieldIconSolidSharp,
    "thin": UserShieldIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserShieldIconLightSharpDuotone,
    "regular": UserShieldIconRegularSharpDuotone,
    "solid": UserShieldIconSolidSharpDuotone,
    "thin": UserShieldIconThinSharpDuotone,
  },
};

export const UserShieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

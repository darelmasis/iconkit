import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserPoliceTieIconLight as UserPoliceTieIconLightClassic, UserPoliceTieIconRegular as UserPoliceTieIconRegularClassic, UserPoliceTieIconSolid as UserPoliceTieIconSolidClassic, UserPoliceTieIconThin as UserPoliceTieIconThinClassic } from "../static/classic/u.js";
import { UserPoliceTieIconDefault as UserPoliceTieIconDefaultDuotone, UserPoliceTieIconLight as UserPoliceTieIconLightDuotone, UserPoliceTieIconRegular as UserPoliceTieIconRegularDuotone, UserPoliceTieIconThin as UserPoliceTieIconThinDuotone } from "../static/duotone/u.js";
import { UserPoliceTieIconLight as UserPoliceTieIconLightSharp, UserPoliceTieIconRegular as UserPoliceTieIconRegularSharp, UserPoliceTieIconSolid as UserPoliceTieIconSolidSharp, UserPoliceTieIconThin as UserPoliceTieIconThinSharp } from "../static/sharp/u.js";
import { UserPoliceTieIconLight as UserPoliceTieIconLightSharpDuotone, UserPoliceTieIconRegular as UserPoliceTieIconRegularSharpDuotone, UserPoliceTieIconSolid as UserPoliceTieIconSolidSharpDuotone, UserPoliceTieIconThin as UserPoliceTieIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserPoliceTieIconLightClassic,
    "regular": UserPoliceTieIconRegularClassic,
    "solid": UserPoliceTieIconSolidClassic,
    "thin": UserPoliceTieIconThinClassic,
  },
  "duotone": {
    "default": UserPoliceTieIconDefaultDuotone,
    "light": UserPoliceTieIconLightDuotone,
    "regular": UserPoliceTieIconRegularDuotone,
    "thin": UserPoliceTieIconThinDuotone,
  },
  "sharp": {
    "light": UserPoliceTieIconLightSharp,
    "regular": UserPoliceTieIconRegularSharp,
    "solid": UserPoliceTieIconSolidSharp,
    "thin": UserPoliceTieIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserPoliceTieIconLightSharpDuotone,
    "regular": UserPoliceTieIconRegularSharpDuotone,
    "solid": UserPoliceTieIconSolidSharpDuotone,
    "thin": UserPoliceTieIconThinSharpDuotone,
  },
};

export const UserPoliceTieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

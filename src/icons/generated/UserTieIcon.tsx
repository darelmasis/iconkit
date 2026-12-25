import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserTieIconLight as UserTieIconLightClassic, UserTieIconRegular as UserTieIconRegularClassic, UserTieIconSolid as UserTieIconSolidClassic, UserTieIconThin as UserTieIconThinClassic } from "../static/classic/u.js";
import { UserTieIconDefault as UserTieIconDefaultDuotone, UserTieIconLight as UserTieIconLightDuotone, UserTieIconRegular as UserTieIconRegularDuotone, UserTieIconThin as UserTieIconThinDuotone } from "../static/duotone/u.js";
import { UserTieIconLight as UserTieIconLightSharp, UserTieIconRegular as UserTieIconRegularSharp, UserTieIconSolid as UserTieIconSolidSharp, UserTieIconThin as UserTieIconThinSharp } from "../static/sharp/u.js";
import { UserTieIconLight as UserTieIconLightSharpDuotone, UserTieIconRegular as UserTieIconRegularSharpDuotone, UserTieIconSolid as UserTieIconSolidSharpDuotone, UserTieIconThin as UserTieIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserTieIconLightClassic,
    "regular": UserTieIconRegularClassic,
    "solid": UserTieIconSolidClassic,
    "thin": UserTieIconThinClassic,
  },
  "duotone": {
    "default": UserTieIconDefaultDuotone,
    "light": UserTieIconLightDuotone,
    "regular": UserTieIconRegularDuotone,
    "thin": UserTieIconThinDuotone,
  },
  "sharp": {
    "light": UserTieIconLightSharp,
    "regular": UserTieIconRegularSharp,
    "solid": UserTieIconSolidSharp,
    "thin": UserTieIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserTieIconLightSharpDuotone,
    "regular": UserTieIconRegularSharpDuotone,
    "solid": UserTieIconSolidSharpDuotone,
    "thin": UserTieIconThinSharpDuotone,
  },
};

export const UserTieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

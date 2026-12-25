import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserHoodieIconLight as UserHoodieIconLightClassic, UserHoodieIconRegular as UserHoodieIconRegularClassic, UserHoodieIconSolid as UserHoodieIconSolidClassic, UserHoodieIconThin as UserHoodieIconThinClassic } from "../static/classic/u.js";
import { UserHoodieIconDefault as UserHoodieIconDefaultDuotone, UserHoodieIconLight as UserHoodieIconLightDuotone, UserHoodieIconRegular as UserHoodieIconRegularDuotone, UserHoodieIconThin as UserHoodieIconThinDuotone } from "../static/duotone/u.js";
import { UserHoodieIconLight as UserHoodieIconLightSharp, UserHoodieIconRegular as UserHoodieIconRegularSharp, UserHoodieIconSolid as UserHoodieIconSolidSharp, UserHoodieIconThin as UserHoodieIconThinSharp } from "../static/sharp/u.js";
import { UserHoodieIconLight as UserHoodieIconLightSharpDuotone, UserHoodieIconRegular as UserHoodieIconRegularSharpDuotone, UserHoodieIconSolid as UserHoodieIconSolidSharpDuotone, UserHoodieIconThin as UserHoodieIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserHoodieIconLightClassic,
    "regular": UserHoodieIconRegularClassic,
    "solid": UserHoodieIconSolidClassic,
    "thin": UserHoodieIconThinClassic,
  },
  "duotone": {
    "default": UserHoodieIconDefaultDuotone,
    "light": UserHoodieIconLightDuotone,
    "regular": UserHoodieIconRegularDuotone,
    "thin": UserHoodieIconThinDuotone,
  },
  "sharp": {
    "light": UserHoodieIconLightSharp,
    "regular": UserHoodieIconRegularSharp,
    "solid": UserHoodieIconSolidSharp,
    "thin": UserHoodieIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserHoodieIconLightSharpDuotone,
    "regular": UserHoodieIconRegularSharpDuotone,
    "solid": UserHoodieIconSolidSharpDuotone,
    "thin": UserHoodieIconThinSharpDuotone,
  },
};

export const UserHoodieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

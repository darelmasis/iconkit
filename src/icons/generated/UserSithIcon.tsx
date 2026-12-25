import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserSithIconLight as UserSithIconLightClassic, UserSithIconRegular as UserSithIconRegularClassic, UserSithIconSolid as UserSithIconSolidClassic, UserSithIconThin as UserSithIconThinClassic } from "../static/classic/u.js";
import { UserSithIconDefault as UserSithIconDefaultDuotone, UserSithIconLight as UserSithIconLightDuotone, UserSithIconRegular as UserSithIconRegularDuotone, UserSithIconThin as UserSithIconThinDuotone } from "../static/duotone/u.js";
import { UserSithIconLight as UserSithIconLightSharp, UserSithIconRegular as UserSithIconRegularSharp, UserSithIconSolid as UserSithIconSolidSharp, UserSithIconThin as UserSithIconThinSharp } from "../static/sharp/u.js";
import { UserSithIconLight as UserSithIconLightSharpDuotone, UserSithIconRegular as UserSithIconRegularSharpDuotone, UserSithIconSolid as UserSithIconSolidSharpDuotone, UserSithIconThin as UserSithIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserSithIconLightClassic,
    "regular": UserSithIconRegularClassic,
    "solid": UserSithIconSolidClassic,
    "thin": UserSithIconThinClassic,
  },
  "duotone": {
    "default": UserSithIconDefaultDuotone,
    "light": UserSithIconLightDuotone,
    "regular": UserSithIconRegularDuotone,
    "thin": UserSithIconThinDuotone,
  },
  "sharp": {
    "light": UserSithIconLightSharp,
    "regular": UserSithIconRegularSharp,
    "solid": UserSithIconSolidSharp,
    "thin": UserSithIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserSithIconLightSharpDuotone,
    "regular": UserSithIconRegularSharpDuotone,
    "solid": UserSithIconSolidSharpDuotone,
    "thin": UserSithIconThinSharpDuotone,
  },
};

export const UserSithIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserLockIconLight as UserLockIconLightClassic, UserLockIconRegular as UserLockIconRegularClassic, UserLockIconSolid as UserLockIconSolidClassic, UserLockIconThin as UserLockIconThinClassic } from "../static/classic/u.js";
import { UserLockIconDefault as UserLockIconDefaultDuotone, UserLockIconLight as UserLockIconLightDuotone, UserLockIconRegular as UserLockIconRegularDuotone, UserLockIconThin as UserLockIconThinDuotone } from "../static/duotone/u.js";
import { UserLockIconLight as UserLockIconLightSharp, UserLockIconRegular as UserLockIconRegularSharp, UserLockIconSolid as UserLockIconSolidSharp, UserLockIconThin as UserLockIconThinSharp } from "../static/sharp/u.js";
import { UserLockIconLight as UserLockIconLightSharpDuotone, UserLockIconRegular as UserLockIconRegularSharpDuotone, UserLockIconSolid as UserLockIconSolidSharpDuotone, UserLockIconThin as UserLockIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserLockIconLightClassic,
    "regular": UserLockIconRegularClassic,
    "solid": UserLockIconSolidClassic,
    "thin": UserLockIconThinClassic,
  },
  "duotone": {
    "default": UserLockIconDefaultDuotone,
    "light": UserLockIconLightDuotone,
    "regular": UserLockIconRegularDuotone,
    "thin": UserLockIconThinDuotone,
  },
  "sharp": {
    "light": UserLockIconLightSharp,
    "regular": UserLockIconRegularSharp,
    "solid": UserLockIconSolidSharp,
    "thin": UserLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserLockIconLightSharpDuotone,
    "regular": UserLockIconRegularSharpDuotone,
    "solid": UserLockIconSolidSharpDuotone,
    "thin": UserLockIconThinSharpDuotone,
  },
};

export const UserLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserUnlockIconLight as UserUnlockIconLightClassic, UserUnlockIconRegular as UserUnlockIconRegularClassic, UserUnlockIconSolid as UserUnlockIconSolidClassic, UserUnlockIconThin as UserUnlockIconThinClassic } from "../static/classic/u.js";
import { UserUnlockIconDefault as UserUnlockIconDefaultDuotone, UserUnlockIconLight as UserUnlockIconLightDuotone, UserUnlockIconRegular as UserUnlockIconRegularDuotone, UserUnlockIconThin as UserUnlockIconThinDuotone } from "../static/duotone/u.js";
import { UserUnlockIconLight as UserUnlockIconLightSharp, UserUnlockIconRegular as UserUnlockIconRegularSharp, UserUnlockIconSolid as UserUnlockIconSolidSharp, UserUnlockIconThin as UserUnlockIconThinSharp } from "../static/sharp/u.js";
import { UserUnlockIconLight as UserUnlockIconLightSharpDuotone, UserUnlockIconRegular as UserUnlockIconRegularSharpDuotone, UserUnlockIconSolid as UserUnlockIconSolidSharpDuotone, UserUnlockIconThin as UserUnlockIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserUnlockIconLightClassic,
    "regular": UserUnlockIconRegularClassic,
    "solid": UserUnlockIconSolidClassic,
    "thin": UserUnlockIconThinClassic,
  },
  "duotone": {
    "default": UserUnlockIconDefaultDuotone,
    "light": UserUnlockIconLightDuotone,
    "regular": UserUnlockIconRegularDuotone,
    "thin": UserUnlockIconThinDuotone,
  },
  "sharp": {
    "light": UserUnlockIconLightSharp,
    "regular": UserUnlockIconRegularSharp,
    "solid": UserUnlockIconSolidSharp,
    "thin": UserUnlockIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserUnlockIconLightSharpDuotone,
    "regular": UserUnlockIconRegularSharpDuotone,
    "solid": UserUnlockIconSolidSharpDuotone,
    "thin": UserUnlockIconThinSharpDuotone,
  },
};

export const UserUnlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

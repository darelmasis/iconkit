import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserAltSlashIconLight as UserAltSlashIconLightClassic, UserAltSlashIconRegular as UserAltSlashIconRegularClassic, UserAltSlashIconSolid as UserAltSlashIconSolidClassic, UserAltSlashIconThin as UserAltSlashIconThinClassic } from "../static/classic/u.js";
import { UserAltSlashIconDefault as UserAltSlashIconDefaultDuotone, UserAltSlashIconLight as UserAltSlashIconLightDuotone, UserAltSlashIconRegular as UserAltSlashIconRegularDuotone, UserAltSlashIconThin as UserAltSlashIconThinDuotone } from "../static/duotone/u.js";
import { UserAltSlashIconLight as UserAltSlashIconLightSharp, UserAltSlashIconRegular as UserAltSlashIconRegularSharp, UserAltSlashIconSolid as UserAltSlashIconSolidSharp, UserAltSlashIconThin as UserAltSlashIconThinSharp } from "../static/sharp/u.js";
import { UserAltSlashIconLight as UserAltSlashIconLightSharpDuotone, UserAltSlashIconRegular as UserAltSlashIconRegularSharpDuotone, UserAltSlashIconSolid as UserAltSlashIconSolidSharpDuotone, UserAltSlashIconThin as UserAltSlashIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserAltSlashIconLightClassic,
    "regular": UserAltSlashIconRegularClassic,
    "solid": UserAltSlashIconSolidClassic,
    "thin": UserAltSlashIconThinClassic,
  },
  "duotone": {
    "default": UserAltSlashIconDefaultDuotone,
    "light": UserAltSlashIconLightDuotone,
    "regular": UserAltSlashIconRegularDuotone,
    "thin": UserAltSlashIconThinDuotone,
  },
  "sharp": {
    "light": UserAltSlashIconLightSharp,
    "regular": UserAltSlashIconRegularSharp,
    "solid": UserAltSlashIconSolidSharp,
    "thin": UserAltSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserAltSlashIconLightSharpDuotone,
    "regular": UserAltSlashIconRegularSharpDuotone,
    "solid": UserAltSlashIconSolidSharpDuotone,
    "thin": UserAltSlashIconThinSharpDuotone,
  },
};

export const UserAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

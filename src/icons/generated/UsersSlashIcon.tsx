import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UsersSlashIconLight as UsersSlashIconLightClassic, UsersSlashIconRegular as UsersSlashIconRegularClassic, UsersSlashIconSolid as UsersSlashIconSolidClassic, UsersSlashIconThin as UsersSlashIconThinClassic } from "../static/classic/u.js";
import { UsersSlashIconDefault as UsersSlashIconDefaultDuotone, UsersSlashIconLight as UsersSlashIconLightDuotone, UsersSlashIconRegular as UsersSlashIconRegularDuotone, UsersSlashIconThin as UsersSlashIconThinDuotone } from "../static/duotone/u.js";
import { UsersSlashIconLight as UsersSlashIconLightSharp, UsersSlashIconRegular as UsersSlashIconRegularSharp, UsersSlashIconSolid as UsersSlashIconSolidSharp, UsersSlashIconThin as UsersSlashIconThinSharp } from "../static/sharp/u.js";
import { UsersSlashIconLight as UsersSlashIconLightSharpDuotone, UsersSlashIconRegular as UsersSlashIconRegularSharpDuotone, UsersSlashIconSolid as UsersSlashIconSolidSharpDuotone, UsersSlashIconThin as UsersSlashIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UsersSlashIconLightClassic,
    "regular": UsersSlashIconRegularClassic,
    "solid": UsersSlashIconSolidClassic,
    "thin": UsersSlashIconThinClassic,
  },
  "duotone": {
    "default": UsersSlashIconDefaultDuotone,
    "light": UsersSlashIconLightDuotone,
    "regular": UsersSlashIconRegularDuotone,
    "thin": UsersSlashIconThinDuotone,
  },
  "sharp": {
    "light": UsersSlashIconLightSharp,
    "regular": UsersSlashIconRegularSharp,
    "solid": UsersSlashIconSolidSharp,
    "thin": UsersSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": UsersSlashIconLightSharpDuotone,
    "regular": UsersSlashIconRegularSharpDuotone,
    "solid": UsersSlashIconSolidSharpDuotone,
    "thin": UsersSlashIconThinSharpDuotone,
  },
};

export const UsersSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

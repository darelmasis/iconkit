import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UsersLineIconLight as UsersLineIconLightClassic, UsersLineIconRegular as UsersLineIconRegularClassic, UsersLineIconSolid as UsersLineIconSolidClassic, UsersLineIconThin as UsersLineIconThinClassic } from "../static/classic/u.js";
import { UsersLineIconDefault as UsersLineIconDefaultDuotone, UsersLineIconLight as UsersLineIconLightDuotone, UsersLineIconRegular as UsersLineIconRegularDuotone, UsersLineIconThin as UsersLineIconThinDuotone } from "../static/duotone/u.js";
import { UsersLineIconLight as UsersLineIconLightSharp, UsersLineIconRegular as UsersLineIconRegularSharp, UsersLineIconSolid as UsersLineIconSolidSharp, UsersLineIconThin as UsersLineIconThinSharp } from "../static/sharp/u.js";
import { UsersLineIconLight as UsersLineIconLightSharpDuotone, UsersLineIconRegular as UsersLineIconRegularSharpDuotone, UsersLineIconSolid as UsersLineIconSolidSharpDuotone, UsersLineIconThin as UsersLineIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UsersLineIconLightClassic,
    "regular": UsersLineIconRegularClassic,
    "solid": UsersLineIconSolidClassic,
    "thin": UsersLineIconThinClassic,
  },
  "duotone": {
    "default": UsersLineIconDefaultDuotone,
    "light": UsersLineIconLightDuotone,
    "regular": UsersLineIconRegularDuotone,
    "thin": UsersLineIconThinDuotone,
  },
  "sharp": {
    "light": UsersLineIconLightSharp,
    "regular": UsersLineIconRegularSharp,
    "solid": UsersLineIconSolidSharp,
    "thin": UsersLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": UsersLineIconLightSharpDuotone,
    "regular": UsersLineIconRegularSharpDuotone,
    "solid": UsersLineIconSolidSharpDuotone,
    "thin": UsersLineIconThinSharpDuotone,
  },
};

export const UsersLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

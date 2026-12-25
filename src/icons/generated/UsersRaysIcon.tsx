import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UsersRaysIconLight as UsersRaysIconLightClassic, UsersRaysIconRegular as UsersRaysIconRegularClassic, UsersRaysIconSolid as UsersRaysIconSolidClassic, UsersRaysIconThin as UsersRaysIconThinClassic } from "../static/classic/u.js";
import { UsersRaysIconDefault as UsersRaysIconDefaultDuotone, UsersRaysIconLight as UsersRaysIconLightDuotone, UsersRaysIconRegular as UsersRaysIconRegularDuotone, UsersRaysIconThin as UsersRaysIconThinDuotone } from "../static/duotone/u.js";
import { UsersRaysIconLight as UsersRaysIconLightSharp, UsersRaysIconRegular as UsersRaysIconRegularSharp, UsersRaysIconSolid as UsersRaysIconSolidSharp, UsersRaysIconThin as UsersRaysIconThinSharp } from "../static/sharp/u.js";
import { UsersRaysIconLight as UsersRaysIconLightSharpDuotone, UsersRaysIconRegular as UsersRaysIconRegularSharpDuotone, UsersRaysIconSolid as UsersRaysIconSolidSharpDuotone, UsersRaysIconThin as UsersRaysIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UsersRaysIconLightClassic,
    "regular": UsersRaysIconRegularClassic,
    "solid": UsersRaysIconSolidClassic,
    "thin": UsersRaysIconThinClassic,
  },
  "duotone": {
    "default": UsersRaysIconDefaultDuotone,
    "light": UsersRaysIconLightDuotone,
    "regular": UsersRaysIconRegularDuotone,
    "thin": UsersRaysIconThinDuotone,
  },
  "sharp": {
    "light": UsersRaysIconLightSharp,
    "regular": UsersRaysIconRegularSharp,
    "solid": UsersRaysIconSolidSharp,
    "thin": UsersRaysIconThinSharp,
  },
  "sharp-duotone": {
    "light": UsersRaysIconLightSharpDuotone,
    "regular": UsersRaysIconRegularSharpDuotone,
    "solid": UsersRaysIconSolidSharpDuotone,
    "thin": UsersRaysIconThinSharpDuotone,
  },
};

export const UsersRaysIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

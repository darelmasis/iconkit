import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UsersViewfinderIconLight as UsersViewfinderIconLightClassic, UsersViewfinderIconRegular as UsersViewfinderIconRegularClassic, UsersViewfinderIconSolid as UsersViewfinderIconSolidClassic, UsersViewfinderIconThin as UsersViewfinderIconThinClassic } from "../static/classic/u.js";
import { UsersViewfinderIconDefault as UsersViewfinderIconDefaultDuotone, UsersViewfinderIconLight as UsersViewfinderIconLightDuotone, UsersViewfinderIconRegular as UsersViewfinderIconRegularDuotone, UsersViewfinderIconThin as UsersViewfinderIconThinDuotone } from "../static/duotone/u.js";
import { UsersViewfinderIconLight as UsersViewfinderIconLightSharp, UsersViewfinderIconRegular as UsersViewfinderIconRegularSharp, UsersViewfinderIconSolid as UsersViewfinderIconSolidSharp, UsersViewfinderIconThin as UsersViewfinderIconThinSharp } from "../static/sharp/u.js";
import { UsersViewfinderIconLight as UsersViewfinderIconLightSharpDuotone, UsersViewfinderIconRegular as UsersViewfinderIconRegularSharpDuotone, UsersViewfinderIconSolid as UsersViewfinderIconSolidSharpDuotone, UsersViewfinderIconThin as UsersViewfinderIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UsersViewfinderIconLightClassic,
    "regular": UsersViewfinderIconRegularClassic,
    "solid": UsersViewfinderIconSolidClassic,
    "thin": UsersViewfinderIconThinClassic,
  },
  "duotone": {
    "default": UsersViewfinderIconDefaultDuotone,
    "light": UsersViewfinderIconLightDuotone,
    "regular": UsersViewfinderIconRegularDuotone,
    "thin": UsersViewfinderIconThinDuotone,
  },
  "sharp": {
    "light": UsersViewfinderIconLightSharp,
    "regular": UsersViewfinderIconRegularSharp,
    "solid": UsersViewfinderIconSolidSharp,
    "thin": UsersViewfinderIconThinSharp,
  },
  "sharp-duotone": {
    "light": UsersViewfinderIconLightSharpDuotone,
    "regular": UsersViewfinderIconRegularSharpDuotone,
    "solid": UsersViewfinderIconSolidSharpDuotone,
    "thin": UsersViewfinderIconThinSharpDuotone,
  },
};

export const UsersViewfinderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

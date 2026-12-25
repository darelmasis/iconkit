import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UsersRectangleIconLight as UsersRectangleIconLightClassic, UsersRectangleIconRegular as UsersRectangleIconRegularClassic, UsersRectangleIconSolid as UsersRectangleIconSolidClassic, UsersRectangleIconThin as UsersRectangleIconThinClassic } from "../static/classic/u.js";
import { UsersRectangleIconDefault as UsersRectangleIconDefaultDuotone, UsersRectangleIconLight as UsersRectangleIconLightDuotone, UsersRectangleIconRegular as UsersRectangleIconRegularDuotone, UsersRectangleIconThin as UsersRectangleIconThinDuotone } from "../static/duotone/u.js";
import { UsersRectangleIconLight as UsersRectangleIconLightSharp, UsersRectangleIconRegular as UsersRectangleIconRegularSharp, UsersRectangleIconSolid as UsersRectangleIconSolidSharp, UsersRectangleIconThin as UsersRectangleIconThinSharp } from "../static/sharp/u.js";
import { UsersRectangleIconLight as UsersRectangleIconLightSharpDuotone, UsersRectangleIconRegular as UsersRectangleIconRegularSharpDuotone, UsersRectangleIconSolid as UsersRectangleIconSolidSharpDuotone, UsersRectangleIconThin as UsersRectangleIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UsersRectangleIconLightClassic,
    "regular": UsersRectangleIconRegularClassic,
    "solid": UsersRectangleIconSolidClassic,
    "thin": UsersRectangleIconThinClassic,
  },
  "duotone": {
    "default": UsersRectangleIconDefaultDuotone,
    "light": UsersRectangleIconLightDuotone,
    "regular": UsersRectangleIconRegularDuotone,
    "thin": UsersRectangleIconThinDuotone,
  },
  "sharp": {
    "light": UsersRectangleIconLightSharp,
    "regular": UsersRectangleIconRegularSharp,
    "solid": UsersRectangleIconSolidSharp,
    "thin": UsersRectangleIconThinSharp,
  },
  "sharp-duotone": {
    "light": UsersRectangleIconLightSharpDuotone,
    "regular": UsersRectangleIconRegularSharpDuotone,
    "solid": UsersRectangleIconSolidSharpDuotone,
    "thin": UsersRectangleIconThinSharpDuotone,
  },
};

export const UsersRectangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserEditIconLight as UserEditIconLightClassic, UserEditIconRegular as UserEditIconRegularClassic, UserEditIconSolid as UserEditIconSolidClassic, UserEditIconThin as UserEditIconThinClassic } from "../static/classic/u.js";
import { UserEditIconDefault as UserEditIconDefaultDuotone, UserEditIconLight as UserEditIconLightDuotone, UserEditIconRegular as UserEditIconRegularDuotone, UserEditIconThin as UserEditIconThinDuotone } from "../static/duotone/u.js";
import { UserEditIconLight as UserEditIconLightSharp, UserEditIconRegular as UserEditIconRegularSharp, UserEditIconSolid as UserEditIconSolidSharp, UserEditIconThin as UserEditIconThinSharp } from "../static/sharp/u.js";
import { UserEditIconLight as UserEditIconLightSharpDuotone, UserEditIconRegular as UserEditIconRegularSharpDuotone, UserEditIconSolid as UserEditIconSolidSharpDuotone, UserEditIconThin as UserEditIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserEditIconLightClassic,
    "regular": UserEditIconRegularClassic,
    "solid": UserEditIconSolidClassic,
    "thin": UserEditIconThinClassic,
  },
  "duotone": {
    "default": UserEditIconDefaultDuotone,
    "light": UserEditIconLightDuotone,
    "regular": UserEditIconRegularDuotone,
    "thin": UserEditIconThinDuotone,
  },
  "sharp": {
    "light": UserEditIconLightSharp,
    "regular": UserEditIconRegularSharp,
    "solid": UserEditIconSolidSharp,
    "thin": UserEditIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserEditIconLightSharpDuotone,
    "regular": UserEditIconRegularSharpDuotone,
    "solid": UserEditIconSolidSharpDuotone,
    "thin": UserEditIconThinSharpDuotone,
  },
};

export const UserEditIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

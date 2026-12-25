import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserGroupSimpleIconLight as UserGroupSimpleIconLightClassic, UserGroupSimpleIconRegular as UserGroupSimpleIconRegularClassic, UserGroupSimpleIconSolid as UserGroupSimpleIconSolidClassic, UserGroupSimpleIconThin as UserGroupSimpleIconThinClassic } from "../static/classic/u.js";
import { UserGroupSimpleIconDefault as UserGroupSimpleIconDefaultDuotone, UserGroupSimpleIconLight as UserGroupSimpleIconLightDuotone, UserGroupSimpleIconRegular as UserGroupSimpleIconRegularDuotone, UserGroupSimpleIconThin as UserGroupSimpleIconThinDuotone } from "../static/duotone/u.js";
import { UserGroupSimpleIconLight as UserGroupSimpleIconLightSharp, UserGroupSimpleIconRegular as UserGroupSimpleIconRegularSharp, UserGroupSimpleIconSolid as UserGroupSimpleIconSolidSharp, UserGroupSimpleIconThin as UserGroupSimpleIconThinSharp } from "../static/sharp/u.js";
import { UserGroupSimpleIconLight as UserGroupSimpleIconLightSharpDuotone, UserGroupSimpleIconRegular as UserGroupSimpleIconRegularSharpDuotone, UserGroupSimpleIconSolid as UserGroupSimpleIconSolidSharpDuotone, UserGroupSimpleIconThin as UserGroupSimpleIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserGroupSimpleIconLightClassic,
    "regular": UserGroupSimpleIconRegularClassic,
    "solid": UserGroupSimpleIconSolidClassic,
    "thin": UserGroupSimpleIconThinClassic,
  },
  "duotone": {
    "default": UserGroupSimpleIconDefaultDuotone,
    "light": UserGroupSimpleIconLightDuotone,
    "regular": UserGroupSimpleIconRegularDuotone,
    "thin": UserGroupSimpleIconThinDuotone,
  },
  "sharp": {
    "light": UserGroupSimpleIconLightSharp,
    "regular": UserGroupSimpleIconRegularSharp,
    "solid": UserGroupSimpleIconSolidSharp,
    "thin": UserGroupSimpleIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserGroupSimpleIconLightSharpDuotone,
    "regular": UserGroupSimpleIconRegularSharpDuotone,
    "solid": UserGroupSimpleIconSolidSharpDuotone,
    "thin": UserGroupSimpleIconThinSharpDuotone,
  },
};

export const UserGroupSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserGroupCrownIconLight as UserGroupCrownIconLightClassic, UserGroupCrownIconRegular as UserGroupCrownIconRegularClassic, UserGroupCrownIconSolid as UserGroupCrownIconSolidClassic, UserGroupCrownIconThin as UserGroupCrownIconThinClassic } from "../static/classic/u.js";
import { UserGroupCrownIconDefault as UserGroupCrownIconDefaultDuotone, UserGroupCrownIconLight as UserGroupCrownIconLightDuotone, UserGroupCrownIconRegular as UserGroupCrownIconRegularDuotone, UserGroupCrownIconThin as UserGroupCrownIconThinDuotone } from "../static/duotone/u.js";
import { UserGroupCrownIconLight as UserGroupCrownIconLightSharp, UserGroupCrownIconRegular as UserGroupCrownIconRegularSharp, UserGroupCrownIconSolid as UserGroupCrownIconSolidSharp, UserGroupCrownIconThin as UserGroupCrownIconThinSharp } from "../static/sharp/u.js";
import { UserGroupCrownIconLight as UserGroupCrownIconLightSharpDuotone, UserGroupCrownIconRegular as UserGroupCrownIconRegularSharpDuotone, UserGroupCrownIconSolid as UserGroupCrownIconSolidSharpDuotone, UserGroupCrownIconThin as UserGroupCrownIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserGroupCrownIconLightClassic,
    "regular": UserGroupCrownIconRegularClassic,
    "solid": UserGroupCrownIconSolidClassic,
    "thin": UserGroupCrownIconThinClassic,
  },
  "duotone": {
    "default": UserGroupCrownIconDefaultDuotone,
    "light": UserGroupCrownIconLightDuotone,
    "regular": UserGroupCrownIconRegularDuotone,
    "thin": UserGroupCrownIconThinDuotone,
  },
  "sharp": {
    "light": UserGroupCrownIconLightSharp,
    "regular": UserGroupCrownIconRegularSharp,
    "solid": UserGroupCrownIconSolidSharp,
    "thin": UserGroupCrownIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserGroupCrownIconLightSharpDuotone,
    "regular": UserGroupCrownIconRegularSharpDuotone,
    "solid": UserGroupCrownIconSolidSharpDuotone,
    "thin": UserGroupCrownIconThinSharpDuotone,
  },
};

export const UserGroupCrownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

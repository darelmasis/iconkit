import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserCrownIconLight as UserCrownIconLightClassic, UserCrownIconRegular as UserCrownIconRegularClassic, UserCrownIconSolid as UserCrownIconSolidClassic, UserCrownIconThin as UserCrownIconThinClassic } from "../static/classic/u.js";
import { UserCrownIconDefault as UserCrownIconDefaultDuotone, UserCrownIconLight as UserCrownIconLightDuotone, UserCrownIconRegular as UserCrownIconRegularDuotone, UserCrownIconThin as UserCrownIconThinDuotone } from "../static/duotone/u.js";
import { UserCrownIconLight as UserCrownIconLightSharp, UserCrownIconRegular as UserCrownIconRegularSharp, UserCrownIconSolid as UserCrownIconSolidSharp, UserCrownIconThin as UserCrownIconThinSharp } from "../static/sharp/u.js";
import { UserCrownIconLight as UserCrownIconLightSharpDuotone, UserCrownIconRegular as UserCrownIconRegularSharpDuotone, UserCrownIconSolid as UserCrownIconSolidSharpDuotone, UserCrownIconThin as UserCrownIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserCrownIconLightClassic,
    "regular": UserCrownIconRegularClassic,
    "solid": UserCrownIconSolidClassic,
    "thin": UserCrownIconThinClassic,
  },
  "duotone": {
    "default": UserCrownIconDefaultDuotone,
    "light": UserCrownIconLightDuotone,
    "regular": UserCrownIconRegularDuotone,
    "thin": UserCrownIconThinDuotone,
  },
  "sharp": {
    "light": UserCrownIconLightSharp,
    "regular": UserCrownIconRegularSharp,
    "solid": UserCrownIconSolidSharp,
    "thin": UserCrownIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserCrownIconLightSharpDuotone,
    "regular": UserCrownIconRegularSharpDuotone,
    "solid": UserCrownIconSolidSharpDuotone,
    "thin": UserCrownIconThinSharpDuotone,
  },
};

export const UserCrownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

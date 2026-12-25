import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserAstronautIconLight as UserAstronautIconLightClassic, UserAstronautIconRegular as UserAstronautIconRegularClassic, UserAstronautIconSolid as UserAstronautIconSolidClassic, UserAstronautIconThin as UserAstronautIconThinClassic } from "../static/classic/u.js";
import { UserAstronautIconDefault as UserAstronautIconDefaultDuotone, UserAstronautIconLight as UserAstronautIconLightDuotone, UserAstronautIconRegular as UserAstronautIconRegularDuotone, UserAstronautIconThin as UserAstronautIconThinDuotone } from "../static/duotone/u.js";
import { UserAstronautIconLight as UserAstronautIconLightSharp, UserAstronautIconRegular as UserAstronautIconRegularSharp, UserAstronautIconSolid as UserAstronautIconSolidSharp, UserAstronautIconThin as UserAstronautIconThinSharp } from "../static/sharp/u.js";
import { UserAstronautIconLight as UserAstronautIconLightSharpDuotone, UserAstronautIconRegular as UserAstronautIconRegularSharpDuotone, UserAstronautIconSolid as UserAstronautIconSolidSharpDuotone, UserAstronautIconThin as UserAstronautIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserAstronautIconLightClassic,
    "regular": UserAstronautIconRegularClassic,
    "solid": UserAstronautIconSolidClassic,
    "thin": UserAstronautIconThinClassic,
  },
  "duotone": {
    "default": UserAstronautIconDefaultDuotone,
    "light": UserAstronautIconLightDuotone,
    "regular": UserAstronautIconRegularDuotone,
    "thin": UserAstronautIconThinDuotone,
  },
  "sharp": {
    "light": UserAstronautIconLightSharp,
    "regular": UserAstronautIconRegularSharp,
    "solid": UserAstronautIconSolidSharp,
    "thin": UserAstronautIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserAstronautIconLightSharpDuotone,
    "regular": UserAstronautIconRegularSharpDuotone,
    "solid": UserAstronautIconSolidSharpDuotone,
    "thin": UserAstronautIconThinSharpDuotone,
  },
};

export const UserAstronautIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

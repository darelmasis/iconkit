import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserChefIconLight as UserChefIconLightClassic, UserChefIconRegular as UserChefIconRegularClassic, UserChefIconSolid as UserChefIconSolidClassic, UserChefIconThin as UserChefIconThinClassic } from "../static/classic/u.js";
import { UserChefIconDefault as UserChefIconDefaultDuotone, UserChefIconLight as UserChefIconLightDuotone, UserChefIconRegular as UserChefIconRegularDuotone, UserChefIconThin as UserChefIconThinDuotone } from "../static/duotone/u.js";
import { UserChefIconLight as UserChefIconLightSharp, UserChefIconRegular as UserChefIconRegularSharp, UserChefIconSolid as UserChefIconSolidSharp, UserChefIconThin as UserChefIconThinSharp } from "../static/sharp/u.js";
import { UserChefIconLight as UserChefIconLightSharpDuotone, UserChefIconRegular as UserChefIconRegularSharpDuotone, UserChefIconSolid as UserChefIconSolidSharpDuotone, UserChefIconThin as UserChefIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserChefIconLightClassic,
    "regular": UserChefIconRegularClassic,
    "solid": UserChefIconSolidClassic,
    "thin": UserChefIconThinClassic,
  },
  "duotone": {
    "default": UserChefIconDefaultDuotone,
    "light": UserChefIconLightDuotone,
    "regular": UserChefIconRegularDuotone,
    "thin": UserChefIconThinDuotone,
  },
  "sharp": {
    "light": UserChefIconLightSharp,
    "regular": UserChefIconRegularSharp,
    "solid": UserChefIconSolidSharp,
    "thin": UserChefIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserChefIconLightSharpDuotone,
    "regular": UserChefIconRegularSharpDuotone,
    "solid": UserChefIconSolidSharpDuotone,
    "thin": UserChefIconThinSharpDuotone,
  },
};

export const UserChefIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

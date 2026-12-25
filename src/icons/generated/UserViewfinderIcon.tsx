import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserViewfinderIconLight as UserViewfinderIconLightClassic, UserViewfinderIconRegular as UserViewfinderIconRegularClassic, UserViewfinderIconSolid as UserViewfinderIconSolidClassic, UserViewfinderIconThin as UserViewfinderIconThinClassic } from "../static/classic/u.js";
import { UserViewfinderIconDefault as UserViewfinderIconDefaultDuotone, UserViewfinderIconLight as UserViewfinderIconLightDuotone, UserViewfinderIconRegular as UserViewfinderIconRegularDuotone, UserViewfinderIconThin as UserViewfinderIconThinDuotone } from "../static/duotone/u.js";
import { UserViewfinderIconLight as UserViewfinderIconLightSharp, UserViewfinderIconRegular as UserViewfinderIconRegularSharp, UserViewfinderIconSolid as UserViewfinderIconSolidSharp, UserViewfinderIconThin as UserViewfinderIconThinSharp } from "../static/sharp/u.js";
import { UserViewfinderIconLight as UserViewfinderIconLightSharpDuotone, UserViewfinderIconRegular as UserViewfinderIconRegularSharpDuotone, UserViewfinderIconSolid as UserViewfinderIconSolidSharpDuotone, UserViewfinderIconThin as UserViewfinderIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserViewfinderIconLightClassic,
    "regular": UserViewfinderIconRegularClassic,
    "solid": UserViewfinderIconSolidClassic,
    "thin": UserViewfinderIconThinClassic,
  },
  "duotone": {
    "default": UserViewfinderIconDefaultDuotone,
    "light": UserViewfinderIconLightDuotone,
    "regular": UserViewfinderIconRegularDuotone,
    "thin": UserViewfinderIconThinDuotone,
  },
  "sharp": {
    "light": UserViewfinderIconLightSharp,
    "regular": UserViewfinderIconRegularSharp,
    "solid": UserViewfinderIconSolidSharp,
    "thin": UserViewfinderIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserViewfinderIconLightSharpDuotone,
    "regular": UserViewfinderIconRegularSharpDuotone,
    "solid": UserViewfinderIconSolidSharpDuotone,
    "thin": UserViewfinderIconThinSharpDuotone,
  },
};

export const UserViewfinderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

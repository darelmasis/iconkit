import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserCirclePlusIconLight as UserCirclePlusIconLightClassic, UserCirclePlusIconRegular as UserCirclePlusIconRegularClassic, UserCirclePlusIconSolid as UserCirclePlusIconSolidClassic, UserCirclePlusIconThin as UserCirclePlusIconThinClassic } from "../static/classic/u.js";
import { UserCirclePlusIconDefault as UserCirclePlusIconDefaultDuotone, UserCirclePlusIconLight as UserCirclePlusIconLightDuotone, UserCirclePlusIconRegular as UserCirclePlusIconRegularDuotone, UserCirclePlusIconThin as UserCirclePlusIconThinDuotone } from "../static/duotone/u.js";
import { UserCirclePlusIconLight as UserCirclePlusIconLightSharp, UserCirclePlusIconRegular as UserCirclePlusIconRegularSharp, UserCirclePlusIconSolid as UserCirclePlusIconSolidSharp, UserCirclePlusIconThin as UserCirclePlusIconThinSharp } from "../static/sharp/u.js";
import { UserCirclePlusIconLight as UserCirclePlusIconLightSharpDuotone, UserCirclePlusIconRegular as UserCirclePlusIconRegularSharpDuotone, UserCirclePlusIconSolid as UserCirclePlusIconSolidSharpDuotone, UserCirclePlusIconThin as UserCirclePlusIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserCirclePlusIconLightClassic,
    "regular": UserCirclePlusIconRegularClassic,
    "solid": UserCirclePlusIconSolidClassic,
    "thin": UserCirclePlusIconThinClassic,
  },
  "duotone": {
    "default": UserCirclePlusIconDefaultDuotone,
    "light": UserCirclePlusIconLightDuotone,
    "regular": UserCirclePlusIconRegularDuotone,
    "thin": UserCirclePlusIconThinDuotone,
  },
  "sharp": {
    "light": UserCirclePlusIconLightSharp,
    "regular": UserCirclePlusIconRegularSharp,
    "solid": UserCirclePlusIconSolidSharp,
    "thin": UserCirclePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserCirclePlusIconLightSharpDuotone,
    "regular": UserCirclePlusIconRegularSharpDuotone,
    "solid": UserCirclePlusIconSolidSharpDuotone,
    "thin": UserCirclePlusIconThinSharpDuotone,
  },
};

export const UserCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

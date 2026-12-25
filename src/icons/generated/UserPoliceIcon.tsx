import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserPoliceIconLight as UserPoliceIconLightClassic, UserPoliceIconRegular as UserPoliceIconRegularClassic, UserPoliceIconSolid as UserPoliceIconSolidClassic, UserPoliceIconThin as UserPoliceIconThinClassic } from "../static/classic/u.js";
import { UserPoliceIconDefault as UserPoliceIconDefaultDuotone, UserPoliceIconLight as UserPoliceIconLightDuotone, UserPoliceIconRegular as UserPoliceIconRegularDuotone, UserPoliceIconThin as UserPoliceIconThinDuotone } from "../static/duotone/u.js";
import { UserPoliceIconLight as UserPoliceIconLightSharp, UserPoliceIconRegular as UserPoliceIconRegularSharp, UserPoliceIconSolid as UserPoliceIconSolidSharp, UserPoliceIconThin as UserPoliceIconThinSharp } from "../static/sharp/u.js";
import { UserPoliceIconLight as UserPoliceIconLightSharpDuotone, UserPoliceIconRegular as UserPoliceIconRegularSharpDuotone, UserPoliceIconSolid as UserPoliceIconSolidSharpDuotone, UserPoliceIconThin as UserPoliceIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserPoliceIconLightClassic,
    "regular": UserPoliceIconRegularClassic,
    "solid": UserPoliceIconSolidClassic,
    "thin": UserPoliceIconThinClassic,
  },
  "duotone": {
    "default": UserPoliceIconDefaultDuotone,
    "light": UserPoliceIconLightDuotone,
    "regular": UserPoliceIconRegularDuotone,
    "thin": UserPoliceIconThinDuotone,
  },
  "sharp": {
    "light": UserPoliceIconLightSharp,
    "regular": UserPoliceIconRegularSharp,
    "solid": UserPoliceIconSolidSharp,
    "thin": UserPoliceIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserPoliceIconLightSharpDuotone,
    "regular": UserPoliceIconRegularSharpDuotone,
    "solid": UserPoliceIconSolidSharpDuotone,
    "thin": UserPoliceIconThinSharpDuotone,
  },
};

export const UserPoliceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

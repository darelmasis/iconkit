import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserNurseIconLight as UserNurseIconLightClassic, UserNurseIconRegular as UserNurseIconRegularClassic, UserNurseIconSolid as UserNurseIconSolidClassic, UserNurseIconThin as UserNurseIconThinClassic } from "../static/classic/u.js";
import { UserNurseIconDefault as UserNurseIconDefaultDuotone, UserNurseIconLight as UserNurseIconLightDuotone, UserNurseIconRegular as UserNurseIconRegularDuotone, UserNurseIconThin as UserNurseIconThinDuotone } from "../static/duotone/u.js";
import { UserNurseIconLight as UserNurseIconLightSharp, UserNurseIconRegular as UserNurseIconRegularSharp, UserNurseIconSolid as UserNurseIconSolidSharp, UserNurseIconThin as UserNurseIconThinSharp } from "../static/sharp/u.js";
import { UserNurseIconLight as UserNurseIconLightSharpDuotone, UserNurseIconRegular as UserNurseIconRegularSharpDuotone, UserNurseIconSolid as UserNurseIconSolidSharpDuotone, UserNurseIconThin as UserNurseIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserNurseIconLightClassic,
    "regular": UserNurseIconRegularClassic,
    "solid": UserNurseIconSolidClassic,
    "thin": UserNurseIconThinClassic,
  },
  "duotone": {
    "default": UserNurseIconDefaultDuotone,
    "light": UserNurseIconLightDuotone,
    "regular": UserNurseIconRegularDuotone,
    "thin": UserNurseIconThinDuotone,
  },
  "sharp": {
    "light": UserNurseIconLightSharp,
    "regular": UserNurseIconRegularSharp,
    "solid": UserNurseIconSolidSharp,
    "thin": UserNurseIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserNurseIconLightSharpDuotone,
    "regular": UserNurseIconRegularSharpDuotone,
    "solid": UserNurseIconSolidSharpDuotone,
    "thin": UserNurseIconThinSharpDuotone,
  },
};

export const UserNurseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

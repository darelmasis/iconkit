import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserVneckIconLight as UserVneckIconLightClassic, UserVneckIconRegular as UserVneckIconRegularClassic, UserVneckIconSolid as UserVneckIconSolidClassic, UserVneckIconThin as UserVneckIconThinClassic } from "../static/classic/u.js";
import { UserVneckIconDefault as UserVneckIconDefaultDuotone, UserVneckIconLight as UserVneckIconLightDuotone, UserVneckIconRegular as UserVneckIconRegularDuotone, UserVneckIconThin as UserVneckIconThinDuotone } from "../static/duotone/u.js";
import { UserVneckIconLight as UserVneckIconLightSharp, UserVneckIconRegular as UserVneckIconRegularSharp, UserVneckIconSolid as UserVneckIconSolidSharp, UserVneckIconThin as UserVneckIconThinSharp } from "../static/sharp/u.js";
import { UserVneckIconLight as UserVneckIconLightSharpDuotone, UserVneckIconRegular as UserVneckIconRegularSharpDuotone, UserVneckIconSolid as UserVneckIconSolidSharpDuotone, UserVneckIconThin as UserVneckIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserVneckIconLightClassic,
    "regular": UserVneckIconRegularClassic,
    "solid": UserVneckIconSolidClassic,
    "thin": UserVneckIconThinClassic,
  },
  "duotone": {
    "default": UserVneckIconDefaultDuotone,
    "light": UserVneckIconLightDuotone,
    "regular": UserVneckIconRegularDuotone,
    "thin": UserVneckIconThinDuotone,
  },
  "sharp": {
    "light": UserVneckIconLightSharp,
    "regular": UserVneckIconRegularSharp,
    "solid": UserVneckIconSolidSharp,
    "thin": UserVneckIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserVneckIconLightSharpDuotone,
    "regular": UserVneckIconRegularSharpDuotone,
    "solid": UserVneckIconSolidSharpDuotone,
    "thin": UserVneckIconThinSharpDuotone,
  },
};

export const UserVneckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

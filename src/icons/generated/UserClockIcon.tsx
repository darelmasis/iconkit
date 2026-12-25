import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserClockIconLight as UserClockIconLightClassic, UserClockIconRegular as UserClockIconRegularClassic, UserClockIconSolid as UserClockIconSolidClassic, UserClockIconThin as UserClockIconThinClassic } from "../static/classic/u.js";
import { UserClockIconDefault as UserClockIconDefaultDuotone, UserClockIconLight as UserClockIconLightDuotone, UserClockIconRegular as UserClockIconRegularDuotone, UserClockIconThin as UserClockIconThinDuotone } from "../static/duotone/u.js";
import { UserClockIconLight as UserClockIconLightSharp, UserClockIconRegular as UserClockIconRegularSharp, UserClockIconSolid as UserClockIconSolidSharp, UserClockIconThin as UserClockIconThinSharp } from "../static/sharp/u.js";
import { UserClockIconLight as UserClockIconLightSharpDuotone, UserClockIconRegular as UserClockIconRegularSharpDuotone, UserClockIconSolid as UserClockIconSolidSharpDuotone, UserClockIconThin as UserClockIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserClockIconLightClassic,
    "regular": UserClockIconRegularClassic,
    "solid": UserClockIconSolidClassic,
    "thin": UserClockIconThinClassic,
  },
  "duotone": {
    "default": UserClockIconDefaultDuotone,
    "light": UserClockIconLightDuotone,
    "regular": UserClockIconRegularDuotone,
    "thin": UserClockIconThinDuotone,
  },
  "sharp": {
    "light": UserClockIconLightSharp,
    "regular": UserClockIconRegularSharp,
    "solid": UserClockIconSolidSharp,
    "thin": UserClockIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserClockIconLightSharpDuotone,
    "regular": UserClockIconRegularSharpDuotone,
    "solid": UserClockIconSolidSharpDuotone,
    "thin": UserClockIconThinSharpDuotone,
  },
};

export const UserClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

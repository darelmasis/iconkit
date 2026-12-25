import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserShakespeareIconLight as UserShakespeareIconLightClassic, UserShakespeareIconRegular as UserShakespeareIconRegularClassic, UserShakespeareIconSolid as UserShakespeareIconSolidClassic, UserShakespeareIconThin as UserShakespeareIconThinClassic } from "../static/classic/u.js";
import { UserShakespeareIconDefault as UserShakespeareIconDefaultDuotone, UserShakespeareIconLight as UserShakespeareIconLightDuotone, UserShakespeareIconRegular as UserShakespeareIconRegularDuotone, UserShakespeareIconThin as UserShakespeareIconThinDuotone } from "../static/duotone/u.js";
import { UserShakespeareIconLight as UserShakespeareIconLightSharp, UserShakespeareIconRegular as UserShakespeareIconRegularSharp, UserShakespeareIconSolid as UserShakespeareIconSolidSharp, UserShakespeareIconThin as UserShakespeareIconThinSharp } from "../static/sharp/u.js";
import { UserShakespeareIconLight as UserShakespeareIconLightSharpDuotone, UserShakespeareIconRegular as UserShakespeareIconRegularSharpDuotone, UserShakespeareIconSolid as UserShakespeareIconSolidSharpDuotone, UserShakespeareIconThin as UserShakespeareIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserShakespeareIconLightClassic,
    "regular": UserShakespeareIconRegularClassic,
    "solid": UserShakespeareIconSolidClassic,
    "thin": UserShakespeareIconThinClassic,
  },
  "duotone": {
    "default": UserShakespeareIconDefaultDuotone,
    "light": UserShakespeareIconLightDuotone,
    "regular": UserShakespeareIconRegularDuotone,
    "thin": UserShakespeareIconThinDuotone,
  },
  "sharp": {
    "light": UserShakespeareIconLightSharp,
    "regular": UserShakespeareIconRegularSharp,
    "solid": UserShakespeareIconSolidSharp,
    "thin": UserShakespeareIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserShakespeareIconLightSharpDuotone,
    "regular": UserShakespeareIconRegularSharpDuotone,
    "solid": UserShakespeareIconSolidSharpDuotone,
    "thin": UserShakespeareIconThinSharpDuotone,
  },
};

export const UserShakespeareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

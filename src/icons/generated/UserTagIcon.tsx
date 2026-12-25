import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserTagIconLight as UserTagIconLightClassic, UserTagIconRegular as UserTagIconRegularClassic, UserTagIconSolid as UserTagIconSolidClassic, UserTagIconThin as UserTagIconThinClassic } from "../static/classic/u.js";
import { UserTagIconDefault as UserTagIconDefaultDuotone, UserTagIconLight as UserTagIconLightDuotone, UserTagIconRegular as UserTagIconRegularDuotone, UserTagIconThin as UserTagIconThinDuotone } from "../static/duotone/u.js";
import { UserTagIconLight as UserTagIconLightSharp, UserTagIconRegular as UserTagIconRegularSharp, UserTagIconSolid as UserTagIconSolidSharp, UserTagIconThin as UserTagIconThinSharp } from "../static/sharp/u.js";
import { UserTagIconLight as UserTagIconLightSharpDuotone, UserTagIconRegular as UserTagIconRegularSharpDuotone, UserTagIconSolid as UserTagIconSolidSharpDuotone, UserTagIconThin as UserTagIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserTagIconLightClassic,
    "regular": UserTagIconRegularClassic,
    "solid": UserTagIconSolidClassic,
    "thin": UserTagIconThinClassic,
  },
  "duotone": {
    "default": UserTagIconDefaultDuotone,
    "light": UserTagIconLightDuotone,
    "regular": UserTagIconRegularDuotone,
    "thin": UserTagIconThinDuotone,
  },
  "sharp": {
    "light": UserTagIconLightSharp,
    "regular": UserTagIconRegularSharp,
    "solid": UserTagIconSolidSharp,
    "thin": UserTagIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserTagIconLightSharpDuotone,
    "regular": UserTagIconRegularSharpDuotone,
    "solid": UserTagIconSolidSharpDuotone,
    "thin": UserTagIconThinSharpDuotone,
  },
};

export const UserTagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

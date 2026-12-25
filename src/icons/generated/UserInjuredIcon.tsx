import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserInjuredIconLight as UserInjuredIconLightClassic, UserInjuredIconRegular as UserInjuredIconRegularClassic, UserInjuredIconSolid as UserInjuredIconSolidClassic, UserInjuredIconThin as UserInjuredIconThinClassic } from "../static/classic/u.js";
import { UserInjuredIconDefault as UserInjuredIconDefaultDuotone, UserInjuredIconLight as UserInjuredIconLightDuotone, UserInjuredIconRegular as UserInjuredIconRegularDuotone, UserInjuredIconThin as UserInjuredIconThinDuotone } from "../static/duotone/u.js";
import { UserInjuredIconLight as UserInjuredIconLightSharp, UserInjuredIconRegular as UserInjuredIconRegularSharp, UserInjuredIconSolid as UserInjuredIconSolidSharp, UserInjuredIconThin as UserInjuredIconThinSharp } from "../static/sharp/u.js";
import { UserInjuredIconLight as UserInjuredIconLightSharpDuotone, UserInjuredIconRegular as UserInjuredIconRegularSharpDuotone, UserInjuredIconSolid as UserInjuredIconSolidSharpDuotone, UserInjuredIconThin as UserInjuredIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserInjuredIconLightClassic,
    "regular": UserInjuredIconRegularClassic,
    "solid": UserInjuredIconSolidClassic,
    "thin": UserInjuredIconThinClassic,
  },
  "duotone": {
    "default": UserInjuredIconDefaultDuotone,
    "light": UserInjuredIconLightDuotone,
    "regular": UserInjuredIconRegularDuotone,
    "thin": UserInjuredIconThinDuotone,
  },
  "sharp": {
    "light": UserInjuredIconLightSharp,
    "regular": UserInjuredIconRegularSharp,
    "solid": UserInjuredIconSolidSharp,
    "thin": UserInjuredIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserInjuredIconLightSharpDuotone,
    "regular": UserInjuredIconRegularSharpDuotone,
    "solid": UserInjuredIconSolidSharpDuotone,
    "thin": UserInjuredIconThinSharpDuotone,
  },
};

export const UserInjuredIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

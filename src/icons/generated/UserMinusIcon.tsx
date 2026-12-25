import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserMinusIconLight as UserMinusIconLightClassic, UserMinusIconRegular as UserMinusIconRegularClassic, UserMinusIconSolid as UserMinusIconSolidClassic, UserMinusIconThin as UserMinusIconThinClassic } from "../static/classic/u.js";
import { UserMinusIconDefault as UserMinusIconDefaultDuotone, UserMinusIconLight as UserMinusIconLightDuotone, UserMinusIconRegular as UserMinusIconRegularDuotone, UserMinusIconThin as UserMinusIconThinDuotone } from "../static/duotone/u.js";
import { UserMinusIconLight as UserMinusIconLightSharp, UserMinusIconRegular as UserMinusIconRegularSharp, UserMinusIconSolid as UserMinusIconSolidSharp, UserMinusIconThin as UserMinusIconThinSharp } from "../static/sharp/u.js";
import { UserMinusIconLight as UserMinusIconLightSharpDuotone, UserMinusIconRegular as UserMinusIconRegularSharpDuotone, UserMinusIconSolid as UserMinusIconSolidSharpDuotone, UserMinusIconThin as UserMinusIconThinSharpDuotone } from "../static/sharp-duotone/u.js";
import { UserMinusIconDuoSemibold as UserMinusIconDuoSemiboldUtility, UserMinusIconFillSemibold as UserMinusIconFillSemiboldUtility, UserMinusIconSemibold as UserMinusIconSemiboldUtility } from "../static/utility/u.js";
import { UserMinusIconSemibold as UserMinusIconSemiboldWhiteboard } from "../static/whiteboard/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserMinusIconLightClassic,
    "regular": UserMinusIconRegularClassic,
    "solid": UserMinusIconSolidClassic,
    "thin": UserMinusIconThinClassic,
  },
  "duotone": {
    "default": UserMinusIconDefaultDuotone,
    "light": UserMinusIconLightDuotone,
    "regular": UserMinusIconRegularDuotone,
    "thin": UserMinusIconThinDuotone,
  },
  "sharp": {
    "light": UserMinusIconLightSharp,
    "regular": UserMinusIconRegularSharp,
    "solid": UserMinusIconSolidSharp,
    "thin": UserMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserMinusIconLightSharpDuotone,
    "regular": UserMinusIconRegularSharpDuotone,
    "solid": UserMinusIconSolidSharpDuotone,
    "thin": UserMinusIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": UserMinusIconDuoSemiboldUtility,
    "fill-semibold": UserMinusIconFillSemiboldUtility,
    "semibold": UserMinusIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": UserMinusIconSemiboldWhiteboard,
  },
};

export const UserMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

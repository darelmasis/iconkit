import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserPlusIconLight as UserPlusIconLightClassic, UserPlusIconRegular as UserPlusIconRegularClassic, UserPlusIconSolid as UserPlusIconSolidClassic, UserPlusIconThin as UserPlusIconThinClassic } from "../static/classic/u.js";
import { UserPlusIconDefault as UserPlusIconDefaultDuotone, UserPlusIconLight as UserPlusIconLightDuotone, UserPlusIconRegular as UserPlusIconRegularDuotone, UserPlusIconThin as UserPlusIconThinDuotone } from "../static/duotone/u.js";
import { UserPlusIconLight as UserPlusIconLightSharp, UserPlusIconRegular as UserPlusIconRegularSharp, UserPlusIconSolid as UserPlusIconSolidSharp, UserPlusIconThin as UserPlusIconThinSharp } from "../static/sharp/u.js";
import { UserPlusIconLight as UserPlusIconLightSharpDuotone, UserPlusIconRegular as UserPlusIconRegularSharpDuotone, UserPlusIconSolid as UserPlusIconSolidSharpDuotone, UserPlusIconThin as UserPlusIconThinSharpDuotone } from "../static/sharp-duotone/u.js";
import { UserPlusIconDuoSemibold as UserPlusIconDuoSemiboldUtility, UserPlusIconFillSemibold as UserPlusIconFillSemiboldUtility, UserPlusIconSemibold as UserPlusIconSemiboldUtility } from "../static/utility/u.js";
import { UserPlusIconSemibold as UserPlusIconSemiboldWhiteboard } from "../static/whiteboard/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserPlusIconLightClassic,
    "regular": UserPlusIconRegularClassic,
    "solid": UserPlusIconSolidClassic,
    "thin": UserPlusIconThinClassic,
  },
  "duotone": {
    "default": UserPlusIconDefaultDuotone,
    "light": UserPlusIconLightDuotone,
    "regular": UserPlusIconRegularDuotone,
    "thin": UserPlusIconThinDuotone,
  },
  "sharp": {
    "light": UserPlusIconLightSharp,
    "regular": UserPlusIconRegularSharp,
    "solid": UserPlusIconSolidSharp,
    "thin": UserPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserPlusIconLightSharpDuotone,
    "regular": UserPlusIconRegularSharpDuotone,
    "solid": UserPlusIconSolidSharpDuotone,
    "thin": UserPlusIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": UserPlusIconDuoSemiboldUtility,
    "fill-semibold": UserPlusIconFillSemiboldUtility,
    "semibold": UserPlusIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": UserPlusIconSemiboldWhiteboard,
  },
};

export const UserPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

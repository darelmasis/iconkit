import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserCheckIconLight as UserCheckIconLightClassic, UserCheckIconRegular as UserCheckIconRegularClassic, UserCheckIconSolid as UserCheckIconSolidClassic, UserCheckIconThin as UserCheckIconThinClassic } from "../static/classic/u.js";
import { UserCheckIconDefault as UserCheckIconDefaultDuotone, UserCheckIconLight as UserCheckIconLightDuotone, UserCheckIconRegular as UserCheckIconRegularDuotone, UserCheckIconThin as UserCheckIconThinDuotone } from "../static/duotone/u.js";
import { UserCheckIconLight as UserCheckIconLightSharp, UserCheckIconRegular as UserCheckIconRegularSharp, UserCheckIconSolid as UserCheckIconSolidSharp, UserCheckIconThin as UserCheckIconThinSharp } from "../static/sharp/u.js";
import { UserCheckIconLight as UserCheckIconLightSharpDuotone, UserCheckIconRegular as UserCheckIconRegularSharpDuotone, UserCheckIconSolid as UserCheckIconSolidSharpDuotone, UserCheckIconThin as UserCheckIconThinSharpDuotone } from "../static/sharp-duotone/u.js";
import { UserCheckIconDuoSemibold as UserCheckIconDuoSemiboldUtility, UserCheckIconFillSemibold as UserCheckIconFillSemiboldUtility, UserCheckIconSemibold as UserCheckIconSemiboldUtility } from "../static/utility/u.js";
import { UserCheckIconSemibold as UserCheckIconSemiboldWhiteboard } from "../static/whiteboard/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserCheckIconLightClassic,
    "regular": UserCheckIconRegularClassic,
    "solid": UserCheckIconSolidClassic,
    "thin": UserCheckIconThinClassic,
  },
  "duotone": {
    "default": UserCheckIconDefaultDuotone,
    "light": UserCheckIconLightDuotone,
    "regular": UserCheckIconRegularDuotone,
    "thin": UserCheckIconThinDuotone,
  },
  "sharp": {
    "light": UserCheckIconLightSharp,
    "regular": UserCheckIconRegularSharp,
    "solid": UserCheckIconSolidSharp,
    "thin": UserCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserCheckIconLightSharpDuotone,
    "regular": UserCheckIconRegularSharpDuotone,
    "solid": UserCheckIconSolidSharpDuotone,
    "thin": UserCheckIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": UserCheckIconDuoSemiboldUtility,
    "fill-semibold": UserCheckIconFillSemiboldUtility,
    "semibold": UserCheckIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": UserCheckIconSemiboldWhiteboard,
  },
};

export const UserCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

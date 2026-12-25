import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserTimesIconLight as UserTimesIconLightClassic, UserTimesIconRegular as UserTimesIconRegularClassic, UserTimesIconSolid as UserTimesIconSolidClassic, UserTimesIconThin as UserTimesIconThinClassic } from "../static/classic/u.js";
import { UserTimesIconDefault as UserTimesIconDefaultDuotone, UserTimesIconLight as UserTimesIconLightDuotone, UserTimesIconRegular as UserTimesIconRegularDuotone, UserTimesIconThin as UserTimesIconThinDuotone } from "../static/duotone/u.js";
import { UserTimesIconLight as UserTimesIconLightSharp, UserTimesIconRegular as UserTimesIconRegularSharp, UserTimesIconSolid as UserTimesIconSolidSharp, UserTimesIconThin as UserTimesIconThinSharp } from "../static/sharp/u.js";
import { UserTimesIconLight as UserTimesIconLightSharpDuotone, UserTimesIconRegular as UserTimesIconRegularSharpDuotone, UserTimesIconSolid as UserTimesIconSolidSharpDuotone, UserTimesIconThin as UserTimesIconThinSharpDuotone } from "../static/sharp-duotone/u.js";
import { UserTimesIconDuoSemibold as UserTimesIconDuoSemiboldUtility, UserTimesIconFillSemibold as UserTimesIconFillSemiboldUtility, UserTimesIconSemibold as UserTimesIconSemiboldUtility } from "../static/utility/u.js";
import { UserTimesIconSemibold as UserTimesIconSemiboldWhiteboard } from "../static/whiteboard/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserTimesIconLightClassic,
    "regular": UserTimesIconRegularClassic,
    "solid": UserTimesIconSolidClassic,
    "thin": UserTimesIconThinClassic,
  },
  "duotone": {
    "default": UserTimesIconDefaultDuotone,
    "light": UserTimesIconLightDuotone,
    "regular": UserTimesIconRegularDuotone,
    "thin": UserTimesIconThinDuotone,
  },
  "sharp": {
    "light": UserTimesIconLightSharp,
    "regular": UserTimesIconRegularSharp,
    "solid": UserTimesIconSolidSharp,
    "thin": UserTimesIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserTimesIconLightSharpDuotone,
    "regular": UserTimesIconRegularSharpDuotone,
    "solid": UserTimesIconSolidSharpDuotone,
    "thin": UserTimesIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": UserTimesIconDuoSemiboldUtility,
    "fill-semibold": UserTimesIconFillSemiboldUtility,
    "semibold": UserTimesIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": UserTimesIconSemiboldWhiteboard,
  },
};

export const UserTimesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

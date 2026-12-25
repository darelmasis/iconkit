import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RocketLaunchIconLight as RocketLaunchIconLightClassic, RocketLaunchIconRegular as RocketLaunchIconRegularClassic, RocketLaunchIconSolid as RocketLaunchIconSolidClassic, RocketLaunchIconThin as RocketLaunchIconThinClassic } from "../static/classic/r.js";
import { RocketLaunchIconDefault as RocketLaunchIconDefaultDuotone, RocketLaunchIconLight as RocketLaunchIconLightDuotone, RocketLaunchIconRegular as RocketLaunchIconRegularDuotone, RocketLaunchIconThin as RocketLaunchIconThinDuotone } from "../static/duotone/r.js";
import { RocketLaunchIconLight as RocketLaunchIconLightSharp, RocketLaunchIconRegular as RocketLaunchIconRegularSharp, RocketLaunchIconSolid as RocketLaunchIconSolidSharp, RocketLaunchIconThin as RocketLaunchIconThinSharp } from "../static/sharp/r.js";
import { RocketLaunchIconLight as RocketLaunchIconLightSharpDuotone, RocketLaunchIconRegular as RocketLaunchIconRegularSharpDuotone, RocketLaunchIconSolid as RocketLaunchIconSolidSharpDuotone, RocketLaunchIconThin as RocketLaunchIconThinSharpDuotone } from "../static/sharp-duotone/r.js";
import { RocketLaunchIconDuoSemibold as RocketLaunchIconDuoSemiboldUtility, RocketLaunchIconFillSemibold as RocketLaunchIconFillSemiboldUtility, RocketLaunchIconSemibold as RocketLaunchIconSemiboldUtility } from "../static/utility/r.js";
import { RocketLaunchIconSemibold as RocketLaunchIconSemiboldWhiteboard } from "../static/whiteboard/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RocketLaunchIconLightClassic,
    "regular": RocketLaunchIconRegularClassic,
    "solid": RocketLaunchIconSolidClassic,
    "thin": RocketLaunchIconThinClassic,
  },
  "duotone": {
    "default": RocketLaunchIconDefaultDuotone,
    "light": RocketLaunchIconLightDuotone,
    "regular": RocketLaunchIconRegularDuotone,
    "thin": RocketLaunchIconThinDuotone,
  },
  "sharp": {
    "light": RocketLaunchIconLightSharp,
    "regular": RocketLaunchIconRegularSharp,
    "solid": RocketLaunchIconSolidSharp,
    "thin": RocketLaunchIconThinSharp,
  },
  "sharp-duotone": {
    "light": RocketLaunchIconLightSharpDuotone,
    "regular": RocketLaunchIconRegularSharpDuotone,
    "solid": RocketLaunchIconSolidSharpDuotone,
    "thin": RocketLaunchIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": RocketLaunchIconDuoSemiboldUtility,
    "fill-semibold": RocketLaunchIconFillSemiboldUtility,
    "semibold": RocketLaunchIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": RocketLaunchIconSemiboldWhiteboard,
  },
};

export const RocketLaunchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

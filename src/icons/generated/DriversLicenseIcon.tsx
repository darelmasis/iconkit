import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DriversLicenseIconLight as DriversLicenseIconLightClassic, DriversLicenseIconRegular as DriversLicenseIconRegularClassic, DriversLicenseIconSolid as DriversLicenseIconSolidClassic, DriversLicenseIconThin as DriversLicenseIconThinClassic } from "../static/classic/d.js";
import { DriversLicenseIconDefault as DriversLicenseIconDefaultDuotone, DriversLicenseIconLight as DriversLicenseIconLightDuotone, DriversLicenseIconRegular as DriversLicenseIconRegularDuotone, DriversLicenseIconThin as DriversLicenseIconThinDuotone } from "../static/duotone/d.js";
import { DriversLicenseIconLight as DriversLicenseIconLightSharp, DriversLicenseIconRegular as DriversLicenseIconRegularSharp, DriversLicenseIconSolid as DriversLicenseIconSolidSharp, DriversLicenseIconThin as DriversLicenseIconThinSharp } from "../static/sharp/d.js";
import { DriversLicenseIconLight as DriversLicenseIconLightSharpDuotone, DriversLicenseIconRegular as DriversLicenseIconRegularSharpDuotone, DriversLicenseIconSolid as DriversLicenseIconSolidSharpDuotone, DriversLicenseIconThin as DriversLicenseIconThinSharpDuotone } from "../static/sharp-duotone/d.js";
import { DriversLicenseIconDuoSemibold as DriversLicenseIconDuoSemiboldUtility, DriversLicenseIconFillSemibold as DriversLicenseIconFillSemiboldUtility, DriversLicenseIconSemibold as DriversLicenseIconSemiboldUtility } from "../static/utility/d.js";
import { DriversLicenseIconSemibold as DriversLicenseIconSemiboldWhiteboard } from "../static/whiteboard/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DriversLicenseIconLightClassic,
    "regular": DriversLicenseIconRegularClassic,
    "solid": DriversLicenseIconSolidClassic,
    "thin": DriversLicenseIconThinClassic,
  },
  "duotone": {
    "default": DriversLicenseIconDefaultDuotone,
    "light": DriversLicenseIconLightDuotone,
    "regular": DriversLicenseIconRegularDuotone,
    "thin": DriversLicenseIconThinDuotone,
  },
  "sharp": {
    "light": DriversLicenseIconLightSharp,
    "regular": DriversLicenseIconRegularSharp,
    "solid": DriversLicenseIconSolidSharp,
    "thin": DriversLicenseIconThinSharp,
  },
  "sharp-duotone": {
    "light": DriversLicenseIconLightSharpDuotone,
    "regular": DriversLicenseIconRegularSharpDuotone,
    "solid": DriversLicenseIconSolidSharpDuotone,
    "thin": DriversLicenseIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": DriversLicenseIconDuoSemiboldUtility,
    "fill-semibold": DriversLicenseIconFillSemiboldUtility,
    "semibold": DriversLicenseIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": DriversLicenseIconSemiboldWhiteboard,
  },
};

export const DriversLicenseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocationArrowUpIconLight as LocationArrowUpIconLightClassic, LocationArrowUpIconRegular as LocationArrowUpIconRegularClassic, LocationArrowUpIconSolid as LocationArrowUpIconSolidClassic, LocationArrowUpIconThin as LocationArrowUpIconThinClassic } from "../static/classic/l.js";
import { LocationArrowUpIconLight as LocationArrowUpIconLightDuotone, LocationArrowUpIconRegular as LocationArrowUpIconRegularDuotone, LocationArrowUpIconThin as LocationArrowUpIconThinDuotone } from "../static/duotone/l.js";
import { LocationArrowUpIconLight as LocationArrowUpIconLightSharp, LocationArrowUpIconRegular as LocationArrowUpIconRegularSharp, LocationArrowUpIconSolid as LocationArrowUpIconSolidSharp, LocationArrowUpIconThin as LocationArrowUpIconThinSharp } from "../static/sharp/l.js";
import { LocationArrowUpIconLight as LocationArrowUpIconLightSharpDuotone, LocationArrowUpIconRegular as LocationArrowUpIconRegularSharpDuotone, LocationArrowUpIconThin as LocationArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LocationArrowUpIconLightClassic,
    "regular": LocationArrowUpIconRegularClassic,
    "solid": LocationArrowUpIconSolidClassic,
    "thin": LocationArrowUpIconThinClassic,
  },
  "duotone": {
    "light": LocationArrowUpIconLightDuotone,
    "regular": LocationArrowUpIconRegularDuotone,
    "thin": LocationArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": LocationArrowUpIconLightSharp,
    "regular": LocationArrowUpIconRegularSharp,
    "solid": LocationArrowUpIconSolidSharp,
    "thin": LocationArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocationArrowUpIconLightSharpDuotone,
    "regular": LocationArrowUpIconRegularSharpDuotone,
    "thin": LocationArrowUpIconThinSharpDuotone,
  },
};

export const LocationArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

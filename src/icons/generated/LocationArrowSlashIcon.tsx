import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocationArrowSlashIconLight as LocationArrowSlashIconLightClassic, LocationArrowSlashIconRegular as LocationArrowSlashIconRegularClassic, LocationArrowSlashIconSolid as LocationArrowSlashIconSolidClassic, LocationArrowSlashIconThin as LocationArrowSlashIconThinClassic } from "../static/classic/l.js";
import { LocationArrowSlashIconDefault as LocationArrowSlashIconDefaultDuotone, LocationArrowSlashIconLight as LocationArrowSlashIconLightDuotone, LocationArrowSlashIconRegular as LocationArrowSlashIconRegularDuotone, LocationArrowSlashIconThin as LocationArrowSlashIconThinDuotone } from "../static/duotone/l.js";
import { LocationArrowSlashIconLight as LocationArrowSlashIconLightSharp, LocationArrowSlashIconRegular as LocationArrowSlashIconRegularSharp, LocationArrowSlashIconSolid as LocationArrowSlashIconSolidSharp, LocationArrowSlashIconThin as LocationArrowSlashIconThinSharp } from "../static/sharp/l.js";
import { LocationArrowSlashIconLight as LocationArrowSlashIconLightSharpDuotone, LocationArrowSlashIconRegular as LocationArrowSlashIconRegularSharpDuotone, LocationArrowSlashIconSolid as LocationArrowSlashIconSolidSharpDuotone, LocationArrowSlashIconThin as LocationArrowSlashIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LocationArrowSlashIconLightClassic,
    "regular": LocationArrowSlashIconRegularClassic,
    "solid": LocationArrowSlashIconSolidClassic,
    "thin": LocationArrowSlashIconThinClassic,
  },
  "duotone": {
    "default": LocationArrowSlashIconDefaultDuotone,
    "light": LocationArrowSlashIconLightDuotone,
    "regular": LocationArrowSlashIconRegularDuotone,
    "thin": LocationArrowSlashIconThinDuotone,
  },
  "sharp": {
    "light": LocationArrowSlashIconLightSharp,
    "regular": LocationArrowSlashIconRegularSharp,
    "solid": LocationArrowSlashIconSolidSharp,
    "thin": LocationArrowSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocationArrowSlashIconLightSharpDuotone,
    "regular": LocationArrowSlashIconRegularSharpDuotone,
    "solid": LocationArrowSlashIconSolidSharpDuotone,
    "thin": LocationArrowSlashIconThinSharpDuotone,
  },
};

export const LocationArrowSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

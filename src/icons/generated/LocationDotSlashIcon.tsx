import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocationDotSlashIconLight as LocationDotSlashIconLightClassic, LocationDotSlashIconRegular as LocationDotSlashIconRegularClassic, LocationDotSlashIconSolid as LocationDotSlashIconSolidClassic, LocationDotSlashIconThin as LocationDotSlashIconThinClassic } from "../static/classic/l.js";
import { LocationDotSlashIconDefault as LocationDotSlashIconDefaultDuotone, LocationDotSlashIconLight as LocationDotSlashIconLightDuotone, LocationDotSlashIconRegular as LocationDotSlashIconRegularDuotone, LocationDotSlashIconThin as LocationDotSlashIconThinDuotone } from "../static/duotone/l.js";
import { LocationDotSlashIconLight as LocationDotSlashIconLightSharp, LocationDotSlashIconRegular as LocationDotSlashIconRegularSharp, LocationDotSlashIconSolid as LocationDotSlashIconSolidSharp, LocationDotSlashIconThin as LocationDotSlashIconThinSharp } from "../static/sharp/l.js";
import { LocationDotSlashIconLight as LocationDotSlashIconLightSharpDuotone, LocationDotSlashIconRegular as LocationDotSlashIconRegularSharpDuotone, LocationDotSlashIconSolid as LocationDotSlashIconSolidSharpDuotone, LocationDotSlashIconThin as LocationDotSlashIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LocationDotSlashIconLightClassic,
    "regular": LocationDotSlashIconRegularClassic,
    "solid": LocationDotSlashIconSolidClassic,
    "thin": LocationDotSlashIconThinClassic,
  },
  "duotone": {
    "default": LocationDotSlashIconDefaultDuotone,
    "light": LocationDotSlashIconLightDuotone,
    "regular": LocationDotSlashIconRegularDuotone,
    "thin": LocationDotSlashIconThinDuotone,
  },
  "sharp": {
    "light": LocationDotSlashIconLightSharp,
    "regular": LocationDotSlashIconRegularSharp,
    "solid": LocationDotSlashIconSolidSharp,
    "thin": LocationDotSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocationDotSlashIconLightSharpDuotone,
    "regular": LocationDotSlashIconRegularSharpDuotone,
    "solid": LocationDotSlashIconSolidSharpDuotone,
    "thin": LocationDotSlashIconThinSharpDuotone,
  },
};

export const LocationDotSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

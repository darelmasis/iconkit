import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocationCrosshairsSlashIconLight as LocationCrosshairsSlashIconLightClassic, LocationCrosshairsSlashIconRegular as LocationCrosshairsSlashIconRegularClassic, LocationCrosshairsSlashIconSolid as LocationCrosshairsSlashIconSolidClassic, LocationCrosshairsSlashIconThin as LocationCrosshairsSlashIconThinClassic } from "../static/classic/l.js";
import { LocationCrosshairsSlashIconDefault as LocationCrosshairsSlashIconDefaultDuotone, LocationCrosshairsSlashIconLight as LocationCrosshairsSlashIconLightDuotone, LocationCrosshairsSlashIconRegular as LocationCrosshairsSlashIconRegularDuotone, LocationCrosshairsSlashIconThin as LocationCrosshairsSlashIconThinDuotone } from "../static/duotone/l.js";
import { LocationCrosshairsSlashIconLight as LocationCrosshairsSlashIconLightSharp, LocationCrosshairsSlashIconRegular as LocationCrosshairsSlashIconRegularSharp, LocationCrosshairsSlashIconSolid as LocationCrosshairsSlashIconSolidSharp, LocationCrosshairsSlashIconThin as LocationCrosshairsSlashIconThinSharp } from "../static/sharp/l.js";
import { LocationCrosshairsSlashIconLight as LocationCrosshairsSlashIconLightSharpDuotone, LocationCrosshairsSlashIconRegular as LocationCrosshairsSlashIconRegularSharpDuotone, LocationCrosshairsSlashIconSolid as LocationCrosshairsSlashIconSolidSharpDuotone, LocationCrosshairsSlashIconThin as LocationCrosshairsSlashIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LocationCrosshairsSlashIconLightClassic,
    "regular": LocationCrosshairsSlashIconRegularClassic,
    "solid": LocationCrosshairsSlashIconSolidClassic,
    "thin": LocationCrosshairsSlashIconThinClassic,
  },
  "duotone": {
    "default": LocationCrosshairsSlashIconDefaultDuotone,
    "light": LocationCrosshairsSlashIconLightDuotone,
    "regular": LocationCrosshairsSlashIconRegularDuotone,
    "thin": LocationCrosshairsSlashIconThinDuotone,
  },
  "sharp": {
    "light": LocationCrosshairsSlashIconLightSharp,
    "regular": LocationCrosshairsSlashIconRegularSharp,
    "solid": LocationCrosshairsSlashIconSolidSharp,
    "thin": LocationCrosshairsSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocationCrosshairsSlashIconLightSharpDuotone,
    "regular": LocationCrosshairsSlashIconRegularSharpDuotone,
    "solid": LocationCrosshairsSlashIconSolidSharpDuotone,
    "thin": LocationCrosshairsSlashIconThinSharpDuotone,
  },
};

export const LocationCrosshairsSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

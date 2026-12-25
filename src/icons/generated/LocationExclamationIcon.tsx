import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocationExclamationIconLight as LocationExclamationIconLightClassic, LocationExclamationIconRegular as LocationExclamationIconRegularClassic, LocationExclamationIconSolid as LocationExclamationIconSolidClassic, LocationExclamationIconThin as LocationExclamationIconThinClassic } from "../static/classic/l.js";
import { LocationExclamationIconDefault as LocationExclamationIconDefaultDuotone, LocationExclamationIconLight as LocationExclamationIconLightDuotone, LocationExclamationIconRegular as LocationExclamationIconRegularDuotone, LocationExclamationIconThin as LocationExclamationIconThinDuotone } from "../static/duotone/l.js";
import { LocationExclamationIconLight as LocationExclamationIconLightSharp, LocationExclamationIconRegular as LocationExclamationIconRegularSharp, LocationExclamationIconSolid as LocationExclamationIconSolidSharp, LocationExclamationIconThin as LocationExclamationIconThinSharp } from "../static/sharp/l.js";
import { LocationExclamationIconLight as LocationExclamationIconLightSharpDuotone, LocationExclamationIconRegular as LocationExclamationIconRegularSharpDuotone, LocationExclamationIconSolid as LocationExclamationIconSolidSharpDuotone, LocationExclamationIconThin as LocationExclamationIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LocationExclamationIconLightClassic,
    "regular": LocationExclamationIconRegularClassic,
    "solid": LocationExclamationIconSolidClassic,
    "thin": LocationExclamationIconThinClassic,
  },
  "duotone": {
    "default": LocationExclamationIconDefaultDuotone,
    "light": LocationExclamationIconLightDuotone,
    "regular": LocationExclamationIconRegularDuotone,
    "thin": LocationExclamationIconThinDuotone,
  },
  "sharp": {
    "light": LocationExclamationIconLightSharp,
    "regular": LocationExclamationIconRegularSharp,
    "solid": LocationExclamationIconSolidSharp,
    "thin": LocationExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocationExclamationIconLightSharpDuotone,
    "regular": LocationExclamationIconRegularSharpDuotone,
    "solid": LocationExclamationIconSolidSharpDuotone,
    "thin": LocationExclamationIconThinSharpDuotone,
  },
};

export const LocationExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

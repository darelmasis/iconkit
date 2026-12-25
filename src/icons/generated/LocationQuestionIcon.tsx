import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LocationQuestionIconLight as LocationQuestionIconLightClassic, LocationQuestionIconRegular as LocationQuestionIconRegularClassic, LocationQuestionIconSolid as LocationQuestionIconSolidClassic, LocationQuestionIconThin as LocationQuestionIconThinClassic } from "../static/classic/l.js";
import { LocationQuestionIconDefault as LocationQuestionIconDefaultDuotone, LocationQuestionIconLight as LocationQuestionIconLightDuotone, LocationQuestionIconRegular as LocationQuestionIconRegularDuotone, LocationQuestionIconThin as LocationQuestionIconThinDuotone } from "../static/duotone/l.js";
import { LocationQuestionIconLight as LocationQuestionIconLightSharp, LocationQuestionIconRegular as LocationQuestionIconRegularSharp, LocationQuestionIconSolid as LocationQuestionIconSolidSharp, LocationQuestionIconThin as LocationQuestionIconThinSharp } from "../static/sharp/l.js";
import { LocationQuestionIconLight as LocationQuestionIconLightSharpDuotone, LocationQuestionIconRegular as LocationQuestionIconRegularSharpDuotone, LocationQuestionIconSolid as LocationQuestionIconSolidSharpDuotone, LocationQuestionIconThin as LocationQuestionIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LocationQuestionIconLightClassic,
    "regular": LocationQuestionIconRegularClassic,
    "solid": LocationQuestionIconSolidClassic,
    "thin": LocationQuestionIconThinClassic,
  },
  "duotone": {
    "default": LocationQuestionIconDefaultDuotone,
    "light": LocationQuestionIconLightDuotone,
    "regular": LocationQuestionIconRegularDuotone,
    "thin": LocationQuestionIconThinDuotone,
  },
  "sharp": {
    "light": LocationQuestionIconLightSharp,
    "regular": LocationQuestionIconRegularSharp,
    "solid": LocationQuestionIconSolidSharp,
    "thin": LocationQuestionIconThinSharp,
  },
  "sharp-duotone": {
    "light": LocationQuestionIconLightSharpDuotone,
    "regular": LocationQuestionIconRegularSharpDuotone,
    "solid": LocationQuestionIconSolidSharpDuotone,
    "thin": LocationQuestionIconThinSharpDuotone,
  },
};

export const LocationQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

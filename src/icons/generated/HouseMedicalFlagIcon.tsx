import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseMedicalFlagIconLight as HouseMedicalFlagIconLightClassic, HouseMedicalFlagIconRegular as HouseMedicalFlagIconRegularClassic, HouseMedicalFlagIconSolid as HouseMedicalFlagIconSolidClassic, HouseMedicalFlagIconThin as HouseMedicalFlagIconThinClassic } from "../static/classic/h.js";
import { HouseMedicalFlagIconDefault as HouseMedicalFlagIconDefaultDuotone, HouseMedicalFlagIconLight as HouseMedicalFlagIconLightDuotone, HouseMedicalFlagIconRegular as HouseMedicalFlagIconRegularDuotone, HouseMedicalFlagIconThin as HouseMedicalFlagIconThinDuotone } from "../static/duotone/h.js";
import { HouseMedicalFlagIconLight as HouseMedicalFlagIconLightSharp, HouseMedicalFlagIconRegular as HouseMedicalFlagIconRegularSharp, HouseMedicalFlagIconSolid as HouseMedicalFlagIconSolidSharp, HouseMedicalFlagIconThin as HouseMedicalFlagIconThinSharp } from "../static/sharp/h.js";
import { HouseMedicalFlagIconLight as HouseMedicalFlagIconLightSharpDuotone, HouseMedicalFlagIconRegular as HouseMedicalFlagIconRegularSharpDuotone, HouseMedicalFlagIconSolid as HouseMedicalFlagIconSolidSharpDuotone, HouseMedicalFlagIconThin as HouseMedicalFlagIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseMedicalFlagIconLightClassic,
    "regular": HouseMedicalFlagIconRegularClassic,
    "solid": HouseMedicalFlagIconSolidClassic,
    "thin": HouseMedicalFlagIconThinClassic,
  },
  "duotone": {
    "default": HouseMedicalFlagIconDefaultDuotone,
    "light": HouseMedicalFlagIconLightDuotone,
    "regular": HouseMedicalFlagIconRegularDuotone,
    "thin": HouseMedicalFlagIconThinDuotone,
  },
  "sharp": {
    "light": HouseMedicalFlagIconLightSharp,
    "regular": HouseMedicalFlagIconRegularSharp,
    "solid": HouseMedicalFlagIconSolidSharp,
    "thin": HouseMedicalFlagIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseMedicalFlagIconLightSharpDuotone,
    "regular": HouseMedicalFlagIconRegularSharpDuotone,
    "solid": HouseMedicalFlagIconSolidSharpDuotone,
    "thin": HouseMedicalFlagIconThinSharpDuotone,
  },
};

export const HouseMedicalFlagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

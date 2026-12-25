import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseMedicalCircleCheckIconLight as HouseMedicalCircleCheckIconLightClassic, HouseMedicalCircleCheckIconRegular as HouseMedicalCircleCheckIconRegularClassic, HouseMedicalCircleCheckIconSolid as HouseMedicalCircleCheckIconSolidClassic, HouseMedicalCircleCheckIconThin as HouseMedicalCircleCheckIconThinClassic } from "../static/classic/h.js";
import { HouseMedicalCircleCheckIconDefault as HouseMedicalCircleCheckIconDefaultDuotone, HouseMedicalCircleCheckIconLight as HouseMedicalCircleCheckIconLightDuotone, HouseMedicalCircleCheckIconRegular as HouseMedicalCircleCheckIconRegularDuotone, HouseMedicalCircleCheckIconThin as HouseMedicalCircleCheckIconThinDuotone } from "../static/duotone/h.js";
import { HouseMedicalCircleCheckIconLight as HouseMedicalCircleCheckIconLightSharp, HouseMedicalCircleCheckIconRegular as HouseMedicalCircleCheckIconRegularSharp, HouseMedicalCircleCheckIconSolid as HouseMedicalCircleCheckIconSolidSharp, HouseMedicalCircleCheckIconThin as HouseMedicalCircleCheckIconThinSharp } from "../static/sharp/h.js";
import { HouseMedicalCircleCheckIconLight as HouseMedicalCircleCheckIconLightSharpDuotone, HouseMedicalCircleCheckIconRegular as HouseMedicalCircleCheckIconRegularSharpDuotone, HouseMedicalCircleCheckIconSolid as HouseMedicalCircleCheckIconSolidSharpDuotone, HouseMedicalCircleCheckIconThin as HouseMedicalCircleCheckIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseMedicalCircleCheckIconLightClassic,
    "regular": HouseMedicalCircleCheckIconRegularClassic,
    "solid": HouseMedicalCircleCheckIconSolidClassic,
    "thin": HouseMedicalCircleCheckIconThinClassic,
  },
  "duotone": {
    "default": HouseMedicalCircleCheckIconDefaultDuotone,
    "light": HouseMedicalCircleCheckIconLightDuotone,
    "regular": HouseMedicalCircleCheckIconRegularDuotone,
    "thin": HouseMedicalCircleCheckIconThinDuotone,
  },
  "sharp": {
    "light": HouseMedicalCircleCheckIconLightSharp,
    "regular": HouseMedicalCircleCheckIconRegularSharp,
    "solid": HouseMedicalCircleCheckIconSolidSharp,
    "thin": HouseMedicalCircleCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseMedicalCircleCheckIconLightSharpDuotone,
    "regular": HouseMedicalCircleCheckIconRegularSharpDuotone,
    "solid": HouseMedicalCircleCheckIconSolidSharpDuotone,
    "thin": HouseMedicalCircleCheckIconThinSharpDuotone,
  },
};

export const HouseMedicalCircleCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseMedicalCircleExclamationIconLight as HouseMedicalCircleExclamationIconLightClassic, HouseMedicalCircleExclamationIconRegular as HouseMedicalCircleExclamationIconRegularClassic, HouseMedicalCircleExclamationIconSolid as HouseMedicalCircleExclamationIconSolidClassic, HouseMedicalCircleExclamationIconThin as HouseMedicalCircleExclamationIconThinClassic } from "../static/classic/h.js";
import { HouseMedicalCircleExclamationIconDefault as HouseMedicalCircleExclamationIconDefaultDuotone, HouseMedicalCircleExclamationIconLight as HouseMedicalCircleExclamationIconLightDuotone, HouseMedicalCircleExclamationIconRegular as HouseMedicalCircleExclamationIconRegularDuotone, HouseMedicalCircleExclamationIconThin as HouseMedicalCircleExclamationIconThinDuotone } from "../static/duotone/h.js";
import { HouseMedicalCircleExclamationIconLight as HouseMedicalCircleExclamationIconLightSharp, HouseMedicalCircleExclamationIconRegular as HouseMedicalCircleExclamationIconRegularSharp, HouseMedicalCircleExclamationIconSolid as HouseMedicalCircleExclamationIconSolidSharp, HouseMedicalCircleExclamationIconThin as HouseMedicalCircleExclamationIconThinSharp } from "../static/sharp/h.js";
import { HouseMedicalCircleExclamationIconLight as HouseMedicalCircleExclamationIconLightSharpDuotone, HouseMedicalCircleExclamationIconRegular as HouseMedicalCircleExclamationIconRegularSharpDuotone, HouseMedicalCircleExclamationIconSolid as HouseMedicalCircleExclamationIconSolidSharpDuotone, HouseMedicalCircleExclamationIconThin as HouseMedicalCircleExclamationIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseMedicalCircleExclamationIconLightClassic,
    "regular": HouseMedicalCircleExclamationIconRegularClassic,
    "solid": HouseMedicalCircleExclamationIconSolidClassic,
    "thin": HouseMedicalCircleExclamationIconThinClassic,
  },
  "duotone": {
    "default": HouseMedicalCircleExclamationIconDefaultDuotone,
    "light": HouseMedicalCircleExclamationIconLightDuotone,
    "regular": HouseMedicalCircleExclamationIconRegularDuotone,
    "thin": HouseMedicalCircleExclamationIconThinDuotone,
  },
  "sharp": {
    "light": HouseMedicalCircleExclamationIconLightSharp,
    "regular": HouseMedicalCircleExclamationIconRegularSharp,
    "solid": HouseMedicalCircleExclamationIconSolidSharp,
    "thin": HouseMedicalCircleExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseMedicalCircleExclamationIconLightSharpDuotone,
    "regular": HouseMedicalCircleExclamationIconRegularSharpDuotone,
    "solid": HouseMedicalCircleExclamationIconSolidSharpDuotone,
    "thin": HouseMedicalCircleExclamationIconThinSharpDuotone,
  },
};

export const HouseMedicalCircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

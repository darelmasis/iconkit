import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseMedicalCircleXmarkIconLight as HouseMedicalCircleXmarkIconLightClassic, HouseMedicalCircleXmarkIconRegular as HouseMedicalCircleXmarkIconRegularClassic, HouseMedicalCircleXmarkIconSolid as HouseMedicalCircleXmarkIconSolidClassic, HouseMedicalCircleXmarkIconThin as HouseMedicalCircleXmarkIconThinClassic } from "../static/classic/h.js";
import { HouseMedicalCircleXmarkIconDefault as HouseMedicalCircleXmarkIconDefaultDuotone, HouseMedicalCircleXmarkIconLight as HouseMedicalCircleXmarkIconLightDuotone, HouseMedicalCircleXmarkIconRegular as HouseMedicalCircleXmarkIconRegularDuotone, HouseMedicalCircleXmarkIconThin as HouseMedicalCircleXmarkIconThinDuotone } from "../static/duotone/h.js";
import { HouseMedicalCircleXmarkIconLight as HouseMedicalCircleXmarkIconLightSharp, HouseMedicalCircleXmarkIconRegular as HouseMedicalCircleXmarkIconRegularSharp, HouseMedicalCircleXmarkIconSolid as HouseMedicalCircleXmarkIconSolidSharp, HouseMedicalCircleXmarkIconThin as HouseMedicalCircleXmarkIconThinSharp } from "../static/sharp/h.js";
import { HouseMedicalCircleXmarkIconLight as HouseMedicalCircleXmarkIconLightSharpDuotone, HouseMedicalCircleXmarkIconRegular as HouseMedicalCircleXmarkIconRegularSharpDuotone, HouseMedicalCircleXmarkIconSolid as HouseMedicalCircleXmarkIconSolidSharpDuotone, HouseMedicalCircleXmarkIconThin as HouseMedicalCircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseMedicalCircleXmarkIconLightClassic,
    "regular": HouseMedicalCircleXmarkIconRegularClassic,
    "solid": HouseMedicalCircleXmarkIconSolidClassic,
    "thin": HouseMedicalCircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": HouseMedicalCircleXmarkIconDefaultDuotone,
    "light": HouseMedicalCircleXmarkIconLightDuotone,
    "regular": HouseMedicalCircleXmarkIconRegularDuotone,
    "thin": HouseMedicalCircleXmarkIconThinDuotone,
  },
  "sharp": {
    "light": HouseMedicalCircleXmarkIconLightSharp,
    "regular": HouseMedicalCircleXmarkIconRegularSharp,
    "solid": HouseMedicalCircleXmarkIconSolidSharp,
    "thin": HouseMedicalCircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseMedicalCircleXmarkIconLightSharpDuotone,
    "regular": HouseMedicalCircleXmarkIconRegularSharpDuotone,
    "solid": HouseMedicalCircleXmarkIconSolidSharpDuotone,
    "thin": HouseMedicalCircleXmarkIconThinSharpDuotone,
  },
};

export const HouseMedicalCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

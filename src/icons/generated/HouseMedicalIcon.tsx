import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HouseMedicalIconLight as HouseMedicalIconLightClassic, HouseMedicalIconRegular as HouseMedicalIconRegularClassic, HouseMedicalIconSolid as HouseMedicalIconSolidClassic, HouseMedicalIconThin as HouseMedicalIconThinClassic } from "../static/classic/h.js";
import { HouseMedicalIconDefault as HouseMedicalIconDefaultDuotone, HouseMedicalIconLight as HouseMedicalIconLightDuotone, HouseMedicalIconRegular as HouseMedicalIconRegularDuotone, HouseMedicalIconThin as HouseMedicalIconThinDuotone } from "../static/duotone/h.js";
import { HouseMedicalIconLight as HouseMedicalIconLightSharp, HouseMedicalIconRegular as HouseMedicalIconRegularSharp, HouseMedicalIconSolid as HouseMedicalIconSolidSharp, HouseMedicalIconThin as HouseMedicalIconThinSharp } from "../static/sharp/h.js";
import { HouseMedicalIconLight as HouseMedicalIconLightSharpDuotone, HouseMedicalIconRegular as HouseMedicalIconRegularSharpDuotone, HouseMedicalIconSolid as HouseMedicalIconSolidSharpDuotone, HouseMedicalIconThin as HouseMedicalIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HouseMedicalIconLightClassic,
    "regular": HouseMedicalIconRegularClassic,
    "solid": HouseMedicalIconSolidClassic,
    "thin": HouseMedicalIconThinClassic,
  },
  "duotone": {
    "default": HouseMedicalIconDefaultDuotone,
    "light": HouseMedicalIconLightDuotone,
    "regular": HouseMedicalIconRegularDuotone,
    "thin": HouseMedicalIconThinDuotone,
  },
  "sharp": {
    "light": HouseMedicalIconLightSharp,
    "regular": HouseMedicalIconRegularSharp,
    "solid": HouseMedicalIconSolidSharp,
    "thin": HouseMedicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": HouseMedicalIconLightSharpDuotone,
    "regular": HouseMedicalIconRegularSharpDuotone,
    "solid": HouseMedicalIconSolidSharpDuotone,
    "thin": HouseMedicalIconThinSharpDuotone,
  },
};

export const HouseMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

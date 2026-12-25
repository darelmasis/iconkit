import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HandHoldingMedicalIconLight as HandHoldingMedicalIconLightClassic, HandHoldingMedicalIconRegular as HandHoldingMedicalIconRegularClassic, HandHoldingMedicalIconSolid as HandHoldingMedicalIconSolidClassic, HandHoldingMedicalIconThin as HandHoldingMedicalIconThinClassic } from "../static/classic/h.js";
import { HandHoldingMedicalIconDefault as HandHoldingMedicalIconDefaultDuotone, HandHoldingMedicalIconLight as HandHoldingMedicalIconLightDuotone, HandHoldingMedicalIconRegular as HandHoldingMedicalIconRegularDuotone, HandHoldingMedicalIconThin as HandHoldingMedicalIconThinDuotone } from "../static/duotone/h.js";
import { HandHoldingMedicalIconLight as HandHoldingMedicalIconLightSharp, HandHoldingMedicalIconRegular as HandHoldingMedicalIconRegularSharp, HandHoldingMedicalIconSolid as HandHoldingMedicalIconSolidSharp, HandHoldingMedicalIconThin as HandHoldingMedicalIconThinSharp } from "../static/sharp/h.js";
import { HandHoldingMedicalIconLight as HandHoldingMedicalIconLightSharpDuotone, HandHoldingMedicalIconRegular as HandHoldingMedicalIconRegularSharpDuotone, HandHoldingMedicalIconSolid as HandHoldingMedicalIconSolidSharpDuotone, HandHoldingMedicalIconThin as HandHoldingMedicalIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HandHoldingMedicalIconLightClassic,
    "regular": HandHoldingMedicalIconRegularClassic,
    "solid": HandHoldingMedicalIconSolidClassic,
    "thin": HandHoldingMedicalIconThinClassic,
  },
  "duotone": {
    "default": HandHoldingMedicalIconDefaultDuotone,
    "light": HandHoldingMedicalIconLightDuotone,
    "regular": HandHoldingMedicalIconRegularDuotone,
    "thin": HandHoldingMedicalIconThinDuotone,
  },
  "sharp": {
    "light": HandHoldingMedicalIconLightSharp,
    "regular": HandHoldingMedicalIconRegularSharp,
    "solid": HandHoldingMedicalIconSolidSharp,
    "thin": HandHoldingMedicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": HandHoldingMedicalIconLightSharpDuotone,
    "regular": HandHoldingMedicalIconRegularSharpDuotone,
    "solid": HandHoldingMedicalIconSolidSharpDuotone,
    "thin": HandHoldingMedicalIconThinSharpDuotone,
  },
};

export const HandHoldingMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

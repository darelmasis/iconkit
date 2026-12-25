import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PumpMedicalIconLight as PumpMedicalIconLightClassic, PumpMedicalIconRegular as PumpMedicalIconRegularClassic, PumpMedicalIconSolid as PumpMedicalIconSolidClassic, PumpMedicalIconThin as PumpMedicalIconThinClassic } from "../static/classic/p.js";
import { PumpMedicalIconDefault as PumpMedicalIconDefaultDuotone, PumpMedicalIconLight as PumpMedicalIconLightDuotone, PumpMedicalIconRegular as PumpMedicalIconRegularDuotone, PumpMedicalIconThin as PumpMedicalIconThinDuotone } from "../static/duotone/p.js";
import { PumpMedicalIconLight as PumpMedicalIconLightSharp, PumpMedicalIconRegular as PumpMedicalIconRegularSharp, PumpMedicalIconSolid as PumpMedicalIconSolidSharp, PumpMedicalIconThin as PumpMedicalIconThinSharp } from "../static/sharp/p.js";
import { PumpMedicalIconLight as PumpMedicalIconLightSharpDuotone, PumpMedicalIconRegular as PumpMedicalIconRegularSharpDuotone, PumpMedicalIconSolid as PumpMedicalIconSolidSharpDuotone, PumpMedicalIconThin as PumpMedicalIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PumpMedicalIconLightClassic,
    "regular": PumpMedicalIconRegularClassic,
    "solid": PumpMedicalIconSolidClassic,
    "thin": PumpMedicalIconThinClassic,
  },
  "duotone": {
    "default": PumpMedicalIconDefaultDuotone,
    "light": PumpMedicalIconLightDuotone,
    "regular": PumpMedicalIconRegularDuotone,
    "thin": PumpMedicalIconThinDuotone,
  },
  "sharp": {
    "light": PumpMedicalIconLightSharp,
    "regular": PumpMedicalIconRegularSharp,
    "solid": PumpMedicalIconSolidSharp,
    "thin": PumpMedicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": PumpMedicalIconLightSharpDuotone,
    "regular": PumpMedicalIconRegularSharpDuotone,
    "solid": PumpMedicalIconSolidSharpDuotone,
    "thin": PumpMedicalIconThinSharpDuotone,
  },
};

export const PumpMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

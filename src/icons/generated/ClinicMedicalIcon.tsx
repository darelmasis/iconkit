import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClinicMedicalIconLight as ClinicMedicalIconLightClassic, ClinicMedicalIconRegular as ClinicMedicalIconRegularClassic, ClinicMedicalIconSolid as ClinicMedicalIconSolidClassic, ClinicMedicalIconThin as ClinicMedicalIconThinClassic } from "../static/classic/c.js";
import { ClinicMedicalIconDefault as ClinicMedicalIconDefaultDuotone, ClinicMedicalIconLight as ClinicMedicalIconLightDuotone, ClinicMedicalIconRegular as ClinicMedicalIconRegularDuotone, ClinicMedicalIconThin as ClinicMedicalIconThinDuotone } from "../static/duotone/c.js";
import { ClinicMedicalIconLight as ClinicMedicalIconLightSharp, ClinicMedicalIconRegular as ClinicMedicalIconRegularSharp, ClinicMedicalIconSolid as ClinicMedicalIconSolidSharp, ClinicMedicalIconThin as ClinicMedicalIconThinSharp } from "../static/sharp/c.js";
import { ClinicMedicalIconLight as ClinicMedicalIconLightSharpDuotone, ClinicMedicalIconRegular as ClinicMedicalIconRegularSharpDuotone, ClinicMedicalIconSolid as ClinicMedicalIconSolidSharpDuotone, ClinicMedicalIconThin as ClinicMedicalIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClinicMedicalIconLightClassic,
    "regular": ClinicMedicalIconRegularClassic,
    "solid": ClinicMedicalIconSolidClassic,
    "thin": ClinicMedicalIconThinClassic,
  },
  "duotone": {
    "default": ClinicMedicalIconDefaultDuotone,
    "light": ClinicMedicalIconLightDuotone,
    "regular": ClinicMedicalIconRegularDuotone,
    "thin": ClinicMedicalIconThinDuotone,
  },
  "sharp": {
    "light": ClinicMedicalIconLightSharp,
    "regular": ClinicMedicalIconRegularSharp,
    "solid": ClinicMedicalIconSolidSharp,
    "thin": ClinicMedicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClinicMedicalIconLightSharpDuotone,
    "regular": ClinicMedicalIconRegularSharpDuotone,
    "solid": ClinicMedicalIconSolidSharpDuotone,
    "thin": ClinicMedicalIconThinSharpDuotone,
  },
};

export const ClinicMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

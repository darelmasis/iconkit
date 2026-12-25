import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PrescriptionBottlePillIconLight as PrescriptionBottlePillIconLightClassic, PrescriptionBottlePillIconRegular as PrescriptionBottlePillIconRegularClassic, PrescriptionBottlePillIconSolid as PrescriptionBottlePillIconSolidClassic, PrescriptionBottlePillIconThin as PrescriptionBottlePillIconThinClassic } from "../static/classic/p.js";
import { PrescriptionBottlePillIconDefault as PrescriptionBottlePillIconDefaultDuotone, PrescriptionBottlePillIconLight as PrescriptionBottlePillIconLightDuotone, PrescriptionBottlePillIconRegular as PrescriptionBottlePillIconRegularDuotone, PrescriptionBottlePillIconThin as PrescriptionBottlePillIconThinDuotone } from "../static/duotone/p.js";
import { PrescriptionBottlePillIconLight as PrescriptionBottlePillIconLightSharp, PrescriptionBottlePillIconRegular as PrescriptionBottlePillIconRegularSharp, PrescriptionBottlePillIconSolid as PrescriptionBottlePillIconSolidSharp, PrescriptionBottlePillIconThin as PrescriptionBottlePillIconThinSharp } from "../static/sharp/p.js";
import { PrescriptionBottlePillIconLight as PrescriptionBottlePillIconLightSharpDuotone, PrescriptionBottlePillIconRegular as PrescriptionBottlePillIconRegularSharpDuotone, PrescriptionBottlePillIconSolid as PrescriptionBottlePillIconSolidSharpDuotone, PrescriptionBottlePillIconThin as PrescriptionBottlePillIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PrescriptionBottlePillIconLightClassic,
    "regular": PrescriptionBottlePillIconRegularClassic,
    "solid": PrescriptionBottlePillIconSolidClassic,
    "thin": PrescriptionBottlePillIconThinClassic,
  },
  "duotone": {
    "default": PrescriptionBottlePillIconDefaultDuotone,
    "light": PrescriptionBottlePillIconLightDuotone,
    "regular": PrescriptionBottlePillIconRegularDuotone,
    "thin": PrescriptionBottlePillIconThinDuotone,
  },
  "sharp": {
    "light": PrescriptionBottlePillIconLightSharp,
    "regular": PrescriptionBottlePillIconRegularSharp,
    "solid": PrescriptionBottlePillIconSolidSharp,
    "thin": PrescriptionBottlePillIconThinSharp,
  },
  "sharp-duotone": {
    "light": PrescriptionBottlePillIconLightSharpDuotone,
    "regular": PrescriptionBottlePillIconRegularSharpDuotone,
    "solid": PrescriptionBottlePillIconSolidSharpDuotone,
    "thin": PrescriptionBottlePillIconThinSharpDuotone,
  },
};

export const PrescriptionBottlePillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

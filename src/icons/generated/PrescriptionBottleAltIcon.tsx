import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PrescriptionBottleAltIconLight as PrescriptionBottleAltIconLightClassic, PrescriptionBottleAltIconRegular as PrescriptionBottleAltIconRegularClassic, PrescriptionBottleAltIconSolid as PrescriptionBottleAltIconSolidClassic, PrescriptionBottleAltIconThin as PrescriptionBottleAltIconThinClassic } from "../static/classic/p.js";
import { PrescriptionBottleAltIconDefault as PrescriptionBottleAltIconDefaultDuotone, PrescriptionBottleAltIconLight as PrescriptionBottleAltIconLightDuotone, PrescriptionBottleAltIconRegular as PrescriptionBottleAltIconRegularDuotone, PrescriptionBottleAltIconThin as PrescriptionBottleAltIconThinDuotone } from "../static/duotone/p.js";
import { PrescriptionBottleAltIconLight as PrescriptionBottleAltIconLightSharp, PrescriptionBottleAltIconRegular as PrescriptionBottleAltIconRegularSharp, PrescriptionBottleAltIconSolid as PrescriptionBottleAltIconSolidSharp, PrescriptionBottleAltIconThin as PrescriptionBottleAltIconThinSharp } from "../static/sharp/p.js";
import { PrescriptionBottleAltIconLight as PrescriptionBottleAltIconLightSharpDuotone, PrescriptionBottleAltIconRegular as PrescriptionBottleAltIconRegularSharpDuotone, PrescriptionBottleAltIconSolid as PrescriptionBottleAltIconSolidSharpDuotone, PrescriptionBottleAltIconThin as PrescriptionBottleAltIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PrescriptionBottleAltIconLightClassic,
    "regular": PrescriptionBottleAltIconRegularClassic,
    "solid": PrescriptionBottleAltIconSolidClassic,
    "thin": PrescriptionBottleAltIconThinClassic,
  },
  "duotone": {
    "default": PrescriptionBottleAltIconDefaultDuotone,
    "light": PrescriptionBottleAltIconLightDuotone,
    "regular": PrescriptionBottleAltIconRegularDuotone,
    "thin": PrescriptionBottleAltIconThinDuotone,
  },
  "sharp": {
    "light": PrescriptionBottleAltIconLightSharp,
    "regular": PrescriptionBottleAltIconRegularSharp,
    "solid": PrescriptionBottleAltIconSolidSharp,
    "thin": PrescriptionBottleAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": PrescriptionBottleAltIconLightSharpDuotone,
    "regular": PrescriptionBottleAltIconRegularSharpDuotone,
    "solid": PrescriptionBottleAltIconSolidSharpDuotone,
    "thin": PrescriptionBottleAltIconThinSharpDuotone,
  },
};

export const PrescriptionBottleAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

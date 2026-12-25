import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PrescriptionBottleIconLight as PrescriptionBottleIconLightClassic, PrescriptionBottleIconRegular as PrescriptionBottleIconRegularClassic, PrescriptionBottleIconSolid as PrescriptionBottleIconSolidClassic, PrescriptionBottleIconThin as PrescriptionBottleIconThinClassic } from "../static/classic/p.js";
import { PrescriptionBottleIconDefault as PrescriptionBottleIconDefaultDuotone, PrescriptionBottleIconLight as PrescriptionBottleIconLightDuotone, PrescriptionBottleIconRegular as PrescriptionBottleIconRegularDuotone, PrescriptionBottleIconThin as PrescriptionBottleIconThinDuotone } from "../static/duotone/p.js";
import { PrescriptionBottleIconLight as PrescriptionBottleIconLightSharp, PrescriptionBottleIconRegular as PrescriptionBottleIconRegularSharp, PrescriptionBottleIconSolid as PrescriptionBottleIconSolidSharp, PrescriptionBottleIconThin as PrescriptionBottleIconThinSharp } from "../static/sharp/p.js";
import { PrescriptionBottleIconLight as PrescriptionBottleIconLightSharpDuotone, PrescriptionBottleIconRegular as PrescriptionBottleIconRegularSharpDuotone, PrescriptionBottleIconSolid as PrescriptionBottleIconSolidSharpDuotone, PrescriptionBottleIconThin as PrescriptionBottleIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PrescriptionBottleIconLightClassic,
    "regular": PrescriptionBottleIconRegularClassic,
    "solid": PrescriptionBottleIconSolidClassic,
    "thin": PrescriptionBottleIconThinClassic,
  },
  "duotone": {
    "default": PrescriptionBottleIconDefaultDuotone,
    "light": PrescriptionBottleIconLightDuotone,
    "regular": PrescriptionBottleIconRegularDuotone,
    "thin": PrescriptionBottleIconThinDuotone,
  },
  "sharp": {
    "light": PrescriptionBottleIconLightSharp,
    "regular": PrescriptionBottleIconRegularSharp,
    "solid": PrescriptionBottleIconSolidSharp,
    "thin": PrescriptionBottleIconThinSharp,
  },
  "sharp-duotone": {
    "light": PrescriptionBottleIconLightSharpDuotone,
    "regular": PrescriptionBottleIconRegularSharpDuotone,
    "solid": PrescriptionBottleIconSolidSharpDuotone,
    "thin": PrescriptionBottleIconThinSharpDuotone,
  },
};

export const PrescriptionBottleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

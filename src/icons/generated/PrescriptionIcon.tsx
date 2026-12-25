import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PrescriptionIconLight as PrescriptionIconLightClassic, PrescriptionIconRegular as PrescriptionIconRegularClassic, PrescriptionIconSolid as PrescriptionIconSolidClassic, PrescriptionIconThin as PrescriptionIconThinClassic } from "../static/classic/p.js";
import { PrescriptionIconDefault as PrescriptionIconDefaultDuotone, PrescriptionIconLight as PrescriptionIconLightDuotone, PrescriptionIconRegular as PrescriptionIconRegularDuotone, PrescriptionIconThin as PrescriptionIconThinDuotone } from "../static/duotone/p.js";
import { PrescriptionIconLight as PrescriptionIconLightSharp, PrescriptionIconRegular as PrescriptionIconRegularSharp, PrescriptionIconSolid as PrescriptionIconSolidSharp, PrescriptionIconThin as PrescriptionIconThinSharp } from "../static/sharp/p.js";
import { PrescriptionIconLight as PrescriptionIconLightSharpDuotone, PrescriptionIconRegular as PrescriptionIconRegularSharpDuotone, PrescriptionIconSolid as PrescriptionIconSolidSharpDuotone, PrescriptionIconThin as PrescriptionIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PrescriptionIconLightClassic,
    "regular": PrescriptionIconRegularClassic,
    "solid": PrescriptionIconSolidClassic,
    "thin": PrescriptionIconThinClassic,
  },
  "duotone": {
    "default": PrescriptionIconDefaultDuotone,
    "light": PrescriptionIconLightDuotone,
    "regular": PrescriptionIconRegularDuotone,
    "thin": PrescriptionIconThinDuotone,
  },
  "sharp": {
    "light": PrescriptionIconLightSharp,
    "regular": PrescriptionIconRegularSharp,
    "solid": PrescriptionIconSolidSharp,
    "thin": PrescriptionIconThinSharp,
  },
  "sharp-duotone": {
    "light": PrescriptionIconLightSharpDuotone,
    "regular": PrescriptionIconRegularSharpDuotone,
    "solid": PrescriptionIconSolidSharpDuotone,
    "thin": PrescriptionIconThinSharpDuotone,
  },
};

export const PrescriptionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

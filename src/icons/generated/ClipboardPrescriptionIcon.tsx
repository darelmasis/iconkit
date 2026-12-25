import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClipboardPrescriptionIconLight as ClipboardPrescriptionIconLightClassic, ClipboardPrescriptionIconRegular as ClipboardPrescriptionIconRegularClassic, ClipboardPrescriptionIconSolid as ClipboardPrescriptionIconSolidClassic, ClipboardPrescriptionIconThin as ClipboardPrescriptionIconThinClassic } from "../static/classic/c.js";
import { ClipboardPrescriptionIconDefault as ClipboardPrescriptionIconDefaultDuotone, ClipboardPrescriptionIconLight as ClipboardPrescriptionIconLightDuotone, ClipboardPrescriptionIconRegular as ClipboardPrescriptionIconRegularDuotone, ClipboardPrescriptionIconThin as ClipboardPrescriptionIconThinDuotone } from "../static/duotone/c.js";
import { ClipboardPrescriptionIconLight as ClipboardPrescriptionIconLightSharp, ClipboardPrescriptionIconRegular as ClipboardPrescriptionIconRegularSharp, ClipboardPrescriptionIconSolid as ClipboardPrescriptionIconSolidSharp, ClipboardPrescriptionIconThin as ClipboardPrescriptionIconThinSharp } from "../static/sharp/c.js";
import { ClipboardPrescriptionIconLight as ClipboardPrescriptionIconLightSharpDuotone, ClipboardPrescriptionIconRegular as ClipboardPrescriptionIconRegularSharpDuotone, ClipboardPrescriptionIconSolid as ClipboardPrescriptionIconSolidSharpDuotone, ClipboardPrescriptionIconThin as ClipboardPrescriptionIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClipboardPrescriptionIconLightClassic,
    "regular": ClipboardPrescriptionIconRegularClassic,
    "solid": ClipboardPrescriptionIconSolidClassic,
    "thin": ClipboardPrescriptionIconThinClassic,
  },
  "duotone": {
    "default": ClipboardPrescriptionIconDefaultDuotone,
    "light": ClipboardPrescriptionIconLightDuotone,
    "regular": ClipboardPrescriptionIconRegularDuotone,
    "thin": ClipboardPrescriptionIconThinDuotone,
  },
  "sharp": {
    "light": ClipboardPrescriptionIconLightSharp,
    "regular": ClipboardPrescriptionIconRegularSharp,
    "solid": ClipboardPrescriptionIconSolidSharp,
    "thin": ClipboardPrescriptionIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClipboardPrescriptionIconLightSharpDuotone,
    "regular": ClipboardPrescriptionIconRegularSharpDuotone,
    "solid": ClipboardPrescriptionIconSolidSharpDuotone,
    "thin": ClipboardPrescriptionIconThinSharpDuotone,
  },
};

export const ClipboardPrescriptionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ClipboardMedicalIconLight as ClipboardMedicalIconLightClassic, ClipboardMedicalIconRegular as ClipboardMedicalIconRegularClassic, ClipboardMedicalIconSolid as ClipboardMedicalIconSolidClassic, ClipboardMedicalIconThin as ClipboardMedicalIconThinClassic } from "../static/classic/c.js";
import { ClipboardMedicalIconDefault as ClipboardMedicalIconDefaultDuotone, ClipboardMedicalIconLight as ClipboardMedicalIconLightDuotone, ClipboardMedicalIconRegular as ClipboardMedicalIconRegularDuotone, ClipboardMedicalIconThin as ClipboardMedicalIconThinDuotone } from "../static/duotone/c.js";
import { ClipboardMedicalIconLight as ClipboardMedicalIconLightSharp, ClipboardMedicalIconRegular as ClipboardMedicalIconRegularSharp, ClipboardMedicalIconSolid as ClipboardMedicalIconSolidSharp, ClipboardMedicalIconThin as ClipboardMedicalIconThinSharp } from "../static/sharp/c.js";
import { ClipboardMedicalIconLight as ClipboardMedicalIconLightSharpDuotone, ClipboardMedicalIconRegular as ClipboardMedicalIconRegularSharpDuotone, ClipboardMedicalIconSolid as ClipboardMedicalIconSolidSharpDuotone, ClipboardMedicalIconThin as ClipboardMedicalIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ClipboardMedicalIconLightClassic,
    "regular": ClipboardMedicalIconRegularClassic,
    "solid": ClipboardMedicalIconSolidClassic,
    "thin": ClipboardMedicalIconThinClassic,
  },
  "duotone": {
    "default": ClipboardMedicalIconDefaultDuotone,
    "light": ClipboardMedicalIconLightDuotone,
    "regular": ClipboardMedicalIconRegularDuotone,
    "thin": ClipboardMedicalIconThinDuotone,
  },
  "sharp": {
    "light": ClipboardMedicalIconLightSharp,
    "regular": ClipboardMedicalIconRegularSharp,
    "solid": ClipboardMedicalIconSolidSharp,
    "thin": ClipboardMedicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": ClipboardMedicalIconLightSharpDuotone,
    "regular": ClipboardMedicalIconRegularSharpDuotone,
    "solid": ClipboardMedicalIconSolidSharpDuotone,
    "thin": ClipboardMedicalIconThinSharpDuotone,
  },
};

export const ClipboardMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

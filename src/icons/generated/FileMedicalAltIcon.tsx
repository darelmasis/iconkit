import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileMedicalAltIconLight as FileMedicalAltIconLightClassic, FileMedicalAltIconRegular as FileMedicalAltIconRegularClassic, FileMedicalAltIconSolid as FileMedicalAltIconSolidClassic, FileMedicalAltIconThin as FileMedicalAltIconThinClassic } from "../static/classic/f.js";
import { FileMedicalAltIconDefault as FileMedicalAltIconDefaultDuotone, FileMedicalAltIconLight as FileMedicalAltIconLightDuotone, FileMedicalAltIconRegular as FileMedicalAltIconRegularDuotone, FileMedicalAltIconThin as FileMedicalAltIconThinDuotone } from "../static/duotone/f.js";
import { FileMedicalAltIconLight as FileMedicalAltIconLightSharp, FileMedicalAltIconRegular as FileMedicalAltIconRegularSharp, FileMedicalAltIconSolid as FileMedicalAltIconSolidSharp, FileMedicalAltIconThin as FileMedicalAltIconThinSharp } from "../static/sharp/f.js";
import { FileMedicalAltIconLight as FileMedicalAltIconLightSharpDuotone, FileMedicalAltIconRegular as FileMedicalAltIconRegularSharpDuotone, FileMedicalAltIconSolid as FileMedicalAltIconSolidSharpDuotone, FileMedicalAltIconThin as FileMedicalAltIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileMedicalAltIconLightClassic,
    "regular": FileMedicalAltIconRegularClassic,
    "solid": FileMedicalAltIconSolidClassic,
    "thin": FileMedicalAltIconThinClassic,
  },
  "duotone": {
    "default": FileMedicalAltIconDefaultDuotone,
    "light": FileMedicalAltIconLightDuotone,
    "regular": FileMedicalAltIconRegularDuotone,
    "thin": FileMedicalAltIconThinDuotone,
  },
  "sharp": {
    "light": FileMedicalAltIconLightSharp,
    "regular": FileMedicalAltIconRegularSharp,
    "solid": FileMedicalAltIconSolidSharp,
    "thin": FileMedicalAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileMedicalAltIconLightSharpDuotone,
    "regular": FileMedicalAltIconRegularSharpDuotone,
    "solid": FileMedicalAltIconSolidSharpDuotone,
    "thin": FileMedicalAltIconThinSharpDuotone,
  },
};

export const FileMedicalAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

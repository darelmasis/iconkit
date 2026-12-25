import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FilePrescriptionIconLight as FilePrescriptionIconLightClassic, FilePrescriptionIconRegular as FilePrescriptionIconRegularClassic, FilePrescriptionIconSolid as FilePrescriptionIconSolidClassic, FilePrescriptionIconThin as FilePrescriptionIconThinClassic } from "../static/classic/f.js";
import { FilePrescriptionIconDefault as FilePrescriptionIconDefaultDuotone, FilePrescriptionIconLight as FilePrescriptionIconLightDuotone, FilePrescriptionIconRegular as FilePrescriptionIconRegularDuotone, FilePrescriptionIconThin as FilePrescriptionIconThinDuotone } from "../static/duotone/f.js";
import { FilePrescriptionIconLight as FilePrescriptionIconLightSharp, FilePrescriptionIconRegular as FilePrescriptionIconRegularSharp, FilePrescriptionIconSolid as FilePrescriptionIconSolidSharp, FilePrescriptionIconThin as FilePrescriptionIconThinSharp } from "../static/sharp/f.js";
import { FilePrescriptionIconLight as FilePrescriptionIconLightSharpDuotone, FilePrescriptionIconRegular as FilePrescriptionIconRegularSharpDuotone, FilePrescriptionIconSolid as FilePrescriptionIconSolidSharpDuotone, FilePrescriptionIconThin as FilePrescriptionIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FilePrescriptionIconLightClassic,
    "regular": FilePrescriptionIconRegularClassic,
    "solid": FilePrescriptionIconSolidClassic,
    "thin": FilePrescriptionIconThinClassic,
  },
  "duotone": {
    "default": FilePrescriptionIconDefaultDuotone,
    "light": FilePrescriptionIconLightDuotone,
    "regular": FilePrescriptionIconRegularDuotone,
    "thin": FilePrescriptionIconThinDuotone,
  },
  "sharp": {
    "light": FilePrescriptionIconLightSharp,
    "regular": FilePrescriptionIconRegularSharp,
    "solid": FilePrescriptionIconSolidSharp,
    "thin": FilePrescriptionIconThinSharp,
  },
  "sharp-duotone": {
    "light": FilePrescriptionIconLightSharpDuotone,
    "regular": FilePrescriptionIconRegularSharpDuotone,
    "solid": FilePrescriptionIconSolidSharpDuotone,
    "thin": FilePrescriptionIconThinSharpDuotone,
  },
};

export const FilePrescriptionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

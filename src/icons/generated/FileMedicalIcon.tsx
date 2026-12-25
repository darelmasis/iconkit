import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileMedicalIconLight as FileMedicalIconLightClassic, FileMedicalIconRegular as FileMedicalIconRegularClassic, FileMedicalIconSolid as FileMedicalIconSolidClassic, FileMedicalIconThin as FileMedicalIconThinClassic } from "../static/classic/f.js";
import { FileMedicalIconDefault as FileMedicalIconDefaultDuotone, FileMedicalIconLight as FileMedicalIconLightDuotone, FileMedicalIconRegular as FileMedicalIconRegularDuotone, FileMedicalIconThin as FileMedicalIconThinDuotone } from "../static/duotone/f.js";
import { FileMedicalIconLight as FileMedicalIconLightSharp, FileMedicalIconRegular as FileMedicalIconRegularSharp, FileMedicalIconSolid as FileMedicalIconSolidSharp, FileMedicalIconThin as FileMedicalIconThinSharp } from "../static/sharp/f.js";
import { FileMedicalIconLight as FileMedicalIconLightSharpDuotone, FileMedicalIconRegular as FileMedicalIconRegularSharpDuotone, FileMedicalIconSolid as FileMedicalIconSolidSharpDuotone, FileMedicalIconThin as FileMedicalIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileMedicalIconLightClassic,
    "regular": FileMedicalIconRegularClassic,
    "solid": FileMedicalIconSolidClassic,
    "thin": FileMedicalIconThinClassic,
  },
  "duotone": {
    "default": FileMedicalIconDefaultDuotone,
    "light": FileMedicalIconLightDuotone,
    "regular": FileMedicalIconRegularDuotone,
    "thin": FileMedicalIconThinDuotone,
  },
  "sharp": {
    "light": FileMedicalIconLightSharp,
    "regular": FileMedicalIconRegularSharp,
    "solid": FileMedicalIconSolidSharp,
    "thin": FileMedicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileMedicalIconLightSharpDuotone,
    "regular": FileMedicalIconRegularSharpDuotone,
    "solid": FileMedicalIconSolidSharpDuotone,
    "thin": FileMedicalIconThinSharpDuotone,
  },
};

export const FileMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

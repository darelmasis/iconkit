import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderMedicalIconLight as FolderMedicalIconLightClassic, FolderMedicalIconRegular as FolderMedicalIconRegularClassic, FolderMedicalIconSolid as FolderMedicalIconSolidClassic, FolderMedicalIconThin as FolderMedicalIconThinClassic } from "../static/classic/f.js";
import { FolderMedicalIconDefault as FolderMedicalIconDefaultDuotone, FolderMedicalIconLight as FolderMedicalIconLightDuotone, FolderMedicalIconRegular as FolderMedicalIconRegularDuotone, FolderMedicalIconThin as FolderMedicalIconThinDuotone } from "../static/duotone/f.js";
import { FolderMedicalIconLight as FolderMedicalIconLightSharp, FolderMedicalIconRegular as FolderMedicalIconRegularSharp, FolderMedicalIconSolid as FolderMedicalIconSolidSharp, FolderMedicalIconThin as FolderMedicalIconThinSharp } from "../static/sharp/f.js";
import { FolderMedicalIconLight as FolderMedicalIconLightSharpDuotone, FolderMedicalIconRegular as FolderMedicalIconRegularSharpDuotone, FolderMedicalIconSolid as FolderMedicalIconSolidSharpDuotone, FolderMedicalIconThin as FolderMedicalIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderMedicalIconLightClassic,
    "regular": FolderMedicalIconRegularClassic,
    "solid": FolderMedicalIconSolidClassic,
    "thin": FolderMedicalIconThinClassic,
  },
  "duotone": {
    "default": FolderMedicalIconDefaultDuotone,
    "light": FolderMedicalIconLightDuotone,
    "regular": FolderMedicalIconRegularDuotone,
    "thin": FolderMedicalIconThinDuotone,
  },
  "sharp": {
    "light": FolderMedicalIconLightSharp,
    "regular": FolderMedicalIconRegularSharp,
    "solid": FolderMedicalIconSolidSharp,
    "thin": FolderMedicalIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderMedicalIconLightSharpDuotone,
    "regular": FolderMedicalIconRegularSharpDuotone,
    "solid": FolderMedicalIconSolidSharpDuotone,
    "thin": FolderMedicalIconThinSharpDuotone,
  },
};

export const FolderMedicalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

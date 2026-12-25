import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderArrowDownIconLight as FolderArrowDownIconLightClassic, FolderArrowDownIconRegular as FolderArrowDownIconRegularClassic, FolderArrowDownIconSolid as FolderArrowDownIconSolidClassic, FolderArrowDownIconThin as FolderArrowDownIconThinClassic } from "../static/classic/f.js";
import { FolderArrowDownIconDefault as FolderArrowDownIconDefaultDuotone, FolderArrowDownIconLight as FolderArrowDownIconLightDuotone, FolderArrowDownIconRegular as FolderArrowDownIconRegularDuotone, FolderArrowDownIconThin as FolderArrowDownIconThinDuotone } from "../static/duotone/f.js";
import { FolderArrowDownIconLight as FolderArrowDownIconLightSharp, FolderArrowDownIconRegular as FolderArrowDownIconRegularSharp, FolderArrowDownIconSolid as FolderArrowDownIconSolidSharp, FolderArrowDownIconThin as FolderArrowDownIconThinSharp } from "../static/sharp/f.js";
import { FolderArrowDownIconLight as FolderArrowDownIconLightSharpDuotone, FolderArrowDownIconRegular as FolderArrowDownIconRegularSharpDuotone, FolderArrowDownIconSolid as FolderArrowDownIconSolidSharpDuotone, FolderArrowDownIconThin as FolderArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FolderArrowDownIconSolid as FolderArrowDownIconSolidVellum } from "../static/vellum/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderArrowDownIconLightClassic,
    "regular": FolderArrowDownIconRegularClassic,
    "solid": FolderArrowDownIconSolidClassic,
    "thin": FolderArrowDownIconThinClassic,
  },
  "duotone": {
    "default": FolderArrowDownIconDefaultDuotone,
    "light": FolderArrowDownIconLightDuotone,
    "regular": FolderArrowDownIconRegularDuotone,
    "thin": FolderArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": FolderArrowDownIconLightSharp,
    "regular": FolderArrowDownIconRegularSharp,
    "solid": FolderArrowDownIconSolidSharp,
    "thin": FolderArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderArrowDownIconLightSharpDuotone,
    "regular": FolderArrowDownIconRegularSharpDuotone,
    "solid": FolderArrowDownIconSolidSharpDuotone,
    "thin": FolderArrowDownIconThinSharpDuotone,
  },
  "vellum": {
    "solid": FolderArrowDownIconSolidVellum,
  },
};

export const FolderArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

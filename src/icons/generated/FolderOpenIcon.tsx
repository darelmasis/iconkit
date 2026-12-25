import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderOpenIconLight as FolderOpenIconLightClassic, FolderOpenIconRegular as FolderOpenIconRegularClassic, FolderOpenIconSolid as FolderOpenIconSolidClassic, FolderOpenIconThin as FolderOpenIconThinClassic } from "../static/classic/f.js";
import { FolderOpenIconDefault as FolderOpenIconDefaultDuotone, FolderOpenIconLight as FolderOpenIconLightDuotone, FolderOpenIconRegular as FolderOpenIconRegularDuotone, FolderOpenIconThin as FolderOpenIconThinDuotone } from "../static/duotone/f.js";
import { FolderOpenIconLight as FolderOpenIconLightSharp, FolderOpenIconRegular as FolderOpenIconRegularSharp, FolderOpenIconSolid as FolderOpenIconSolidSharp, FolderOpenIconThin as FolderOpenIconThinSharp } from "../static/sharp/f.js";
import { FolderOpenIconLight as FolderOpenIconLightSharpDuotone, FolderOpenIconRegular as FolderOpenIconRegularSharpDuotone, FolderOpenIconSolid as FolderOpenIconSolidSharpDuotone, FolderOpenIconThin as FolderOpenIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FolderOpenIconSolid as FolderOpenIconSolidVellum } from "../static/vellum/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderOpenIconLightClassic,
    "regular": FolderOpenIconRegularClassic,
    "solid": FolderOpenIconSolidClassic,
    "thin": FolderOpenIconThinClassic,
  },
  "duotone": {
    "default": FolderOpenIconDefaultDuotone,
    "light": FolderOpenIconLightDuotone,
    "regular": FolderOpenIconRegularDuotone,
    "thin": FolderOpenIconThinDuotone,
  },
  "sharp": {
    "light": FolderOpenIconLightSharp,
    "regular": FolderOpenIconRegularSharp,
    "solid": FolderOpenIconSolidSharp,
    "thin": FolderOpenIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderOpenIconLightSharpDuotone,
    "regular": FolderOpenIconRegularSharpDuotone,
    "solid": FolderOpenIconSolidSharpDuotone,
    "thin": FolderOpenIconThinSharpDuotone,
  },
  "vellum": {
    "solid": FolderOpenIconSolidVellum,
  },
};

export const FolderOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

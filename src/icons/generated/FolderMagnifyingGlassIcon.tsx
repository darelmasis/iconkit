import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderMagnifyingGlassIconLight as FolderMagnifyingGlassIconLightClassic, FolderMagnifyingGlassIconRegular as FolderMagnifyingGlassIconRegularClassic, FolderMagnifyingGlassIconSolid as FolderMagnifyingGlassIconSolidClassic, FolderMagnifyingGlassIconThin as FolderMagnifyingGlassIconThinClassic } from "../static/classic/f.js";
import { FolderMagnifyingGlassIconDefault as FolderMagnifyingGlassIconDefaultDuotone, FolderMagnifyingGlassIconLight as FolderMagnifyingGlassIconLightDuotone, FolderMagnifyingGlassIconRegular as FolderMagnifyingGlassIconRegularDuotone, FolderMagnifyingGlassIconThin as FolderMagnifyingGlassIconThinDuotone } from "../static/duotone/f.js";
import { FolderMagnifyingGlassIconLight as FolderMagnifyingGlassIconLightSharp, FolderMagnifyingGlassIconRegular as FolderMagnifyingGlassIconRegularSharp, FolderMagnifyingGlassIconSolid as FolderMagnifyingGlassIconSolidSharp, FolderMagnifyingGlassIconThin as FolderMagnifyingGlassIconThinSharp } from "../static/sharp/f.js";
import { FolderMagnifyingGlassIconLight as FolderMagnifyingGlassIconLightSharpDuotone, FolderMagnifyingGlassIconRegular as FolderMagnifyingGlassIconRegularSharpDuotone, FolderMagnifyingGlassIconSolid as FolderMagnifyingGlassIconSolidSharpDuotone, FolderMagnifyingGlassIconThin as FolderMagnifyingGlassIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderMagnifyingGlassIconLightClassic,
    "regular": FolderMagnifyingGlassIconRegularClassic,
    "solid": FolderMagnifyingGlassIconSolidClassic,
    "thin": FolderMagnifyingGlassIconThinClassic,
  },
  "duotone": {
    "default": FolderMagnifyingGlassIconDefaultDuotone,
    "light": FolderMagnifyingGlassIconLightDuotone,
    "regular": FolderMagnifyingGlassIconRegularDuotone,
    "thin": FolderMagnifyingGlassIconThinDuotone,
  },
  "sharp": {
    "light": FolderMagnifyingGlassIconLightSharp,
    "regular": FolderMagnifyingGlassIconRegularSharp,
    "solid": FolderMagnifyingGlassIconSolidSharp,
    "thin": FolderMagnifyingGlassIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderMagnifyingGlassIconLightSharpDuotone,
    "regular": FolderMagnifyingGlassIconRegularSharpDuotone,
    "solid": FolderMagnifyingGlassIconSolidSharpDuotone,
    "thin": FolderMagnifyingGlassIconThinSharpDuotone,
  },
};

export const FolderMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

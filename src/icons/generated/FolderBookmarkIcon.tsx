import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderBookmarkIconLight as FolderBookmarkIconLightClassic, FolderBookmarkIconRegular as FolderBookmarkIconRegularClassic, FolderBookmarkIconSolid as FolderBookmarkIconSolidClassic, FolderBookmarkIconThin as FolderBookmarkIconThinClassic } from "../static/classic/f.js";
import { FolderBookmarkIconDefault as FolderBookmarkIconDefaultDuotone, FolderBookmarkIconLight as FolderBookmarkIconLightDuotone, FolderBookmarkIconRegular as FolderBookmarkIconRegularDuotone, FolderBookmarkIconThin as FolderBookmarkIconThinDuotone } from "../static/duotone/f.js";
import { FolderBookmarkIconLight as FolderBookmarkIconLightSharp, FolderBookmarkIconRegular as FolderBookmarkIconRegularSharp, FolderBookmarkIconSolid as FolderBookmarkIconSolidSharp, FolderBookmarkIconThin as FolderBookmarkIconThinSharp } from "../static/sharp/f.js";
import { FolderBookmarkIconLight as FolderBookmarkIconLightSharpDuotone, FolderBookmarkIconRegular as FolderBookmarkIconRegularSharpDuotone, FolderBookmarkIconSolid as FolderBookmarkIconSolidSharpDuotone, FolderBookmarkIconThin as FolderBookmarkIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderBookmarkIconLightClassic,
    "regular": FolderBookmarkIconRegularClassic,
    "solid": FolderBookmarkIconSolidClassic,
    "thin": FolderBookmarkIconThinClassic,
  },
  "duotone": {
    "default": FolderBookmarkIconDefaultDuotone,
    "light": FolderBookmarkIconLightDuotone,
    "regular": FolderBookmarkIconRegularDuotone,
    "thin": FolderBookmarkIconThinDuotone,
  },
  "sharp": {
    "light": FolderBookmarkIconLightSharp,
    "regular": FolderBookmarkIconRegularSharp,
    "solid": FolderBookmarkIconSolidSharp,
    "thin": FolderBookmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderBookmarkIconLightSharpDuotone,
    "regular": FolderBookmarkIconRegularSharpDuotone,
    "solid": FolderBookmarkIconSolidSharpDuotone,
    "thin": FolderBookmarkIconThinSharpDuotone,
  },
};

export const FolderBookmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderMusicIconLight as FolderMusicIconLightClassic, FolderMusicIconRegular as FolderMusicIconRegularClassic, FolderMusicIconSolid as FolderMusicIconSolidClassic, FolderMusicIconThin as FolderMusicIconThinClassic } from "../static/classic/f.js";
import { FolderMusicIconDefault as FolderMusicIconDefaultDuotone, FolderMusicIconLight as FolderMusicIconLightDuotone, FolderMusicIconRegular as FolderMusicIconRegularDuotone, FolderMusicIconThin as FolderMusicIconThinDuotone } from "../static/duotone/f.js";
import { FolderMusicIconLight as FolderMusicIconLightSharp, FolderMusicIconRegular as FolderMusicIconRegularSharp, FolderMusicIconSolid as FolderMusicIconSolidSharp, FolderMusicIconThin as FolderMusicIconThinSharp } from "../static/sharp/f.js";
import { FolderMusicIconLight as FolderMusicIconLightSharpDuotone, FolderMusicIconRegular as FolderMusicIconRegularSharpDuotone, FolderMusicIconSolid as FolderMusicIconSolidSharpDuotone, FolderMusicIconThin as FolderMusicIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderMusicIconLightClassic,
    "regular": FolderMusicIconRegularClassic,
    "solid": FolderMusicIconSolidClassic,
    "thin": FolderMusicIconThinClassic,
  },
  "duotone": {
    "default": FolderMusicIconDefaultDuotone,
    "light": FolderMusicIconLightDuotone,
    "regular": FolderMusicIconRegularDuotone,
    "thin": FolderMusicIconThinDuotone,
  },
  "sharp": {
    "light": FolderMusicIconLightSharp,
    "regular": FolderMusicIconRegularSharp,
    "solid": FolderMusicIconSolidSharp,
    "thin": FolderMusicIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderMusicIconLightSharpDuotone,
    "regular": FolderMusicIconRegularSharpDuotone,
    "solid": FolderMusicIconSolidSharpDuotone,
    "thin": FolderMusicIconThinSharpDuotone,
  },
};

export const FolderMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

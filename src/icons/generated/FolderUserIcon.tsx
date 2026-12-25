import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderUserIconLight as FolderUserIconLightClassic, FolderUserIconRegular as FolderUserIconRegularClassic, FolderUserIconSolid as FolderUserIconSolidClassic, FolderUserIconThin as FolderUserIconThinClassic } from "../static/classic/f.js";
import { FolderUserIconDefault as FolderUserIconDefaultDuotone, FolderUserIconLight as FolderUserIconLightDuotone, FolderUserIconRegular as FolderUserIconRegularDuotone, FolderUserIconThin as FolderUserIconThinDuotone } from "../static/duotone/f.js";
import { FolderUserIconLight as FolderUserIconLightSharp, FolderUserIconRegular as FolderUserIconRegularSharp, FolderUserIconSolid as FolderUserIconSolidSharp, FolderUserIconThin as FolderUserIconThinSharp } from "../static/sharp/f.js";
import { FolderUserIconLight as FolderUserIconLightSharpDuotone, FolderUserIconRegular as FolderUserIconRegularSharpDuotone, FolderUserIconSolid as FolderUserIconSolidSharpDuotone, FolderUserIconThin as FolderUserIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderUserIconLightClassic,
    "regular": FolderUserIconRegularClassic,
    "solid": FolderUserIconSolidClassic,
    "thin": FolderUserIconThinClassic,
  },
  "duotone": {
    "default": FolderUserIconDefaultDuotone,
    "light": FolderUserIconLightDuotone,
    "regular": FolderUserIconRegularDuotone,
    "thin": FolderUserIconThinDuotone,
  },
  "sharp": {
    "light": FolderUserIconLightSharp,
    "regular": FolderUserIconRegularSharp,
    "solid": FolderUserIconSolidSharp,
    "thin": FolderUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderUserIconLightSharpDuotone,
    "regular": FolderUserIconRegularSharpDuotone,
    "solid": FolderUserIconSolidSharpDuotone,
    "thin": FolderUserIconThinSharpDuotone,
  },
};

export const FolderUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

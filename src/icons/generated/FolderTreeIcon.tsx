import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderTreeIconLight as FolderTreeIconLightClassic, FolderTreeIconRegular as FolderTreeIconRegularClassic, FolderTreeIconSolid as FolderTreeIconSolidClassic, FolderTreeIconThin as FolderTreeIconThinClassic } from "../static/classic/f.js";
import { FolderTreeIconDefault as FolderTreeIconDefaultDuotone, FolderTreeIconLight as FolderTreeIconLightDuotone, FolderTreeIconRegular as FolderTreeIconRegularDuotone, FolderTreeIconThin as FolderTreeIconThinDuotone } from "../static/duotone/f.js";
import { FolderTreeIconLight as FolderTreeIconLightSharp, FolderTreeIconRegular as FolderTreeIconRegularSharp, FolderTreeIconSolid as FolderTreeIconSolidSharp, FolderTreeIconThin as FolderTreeIconThinSharp } from "../static/sharp/f.js";
import { FolderTreeIconLight as FolderTreeIconLightSharpDuotone, FolderTreeIconRegular as FolderTreeIconRegularSharpDuotone, FolderTreeIconSolid as FolderTreeIconSolidSharpDuotone, FolderTreeIconThin as FolderTreeIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderTreeIconLightClassic,
    "regular": FolderTreeIconRegularClassic,
    "solid": FolderTreeIconSolidClassic,
    "thin": FolderTreeIconThinClassic,
  },
  "duotone": {
    "default": FolderTreeIconDefaultDuotone,
    "light": FolderTreeIconLightDuotone,
    "regular": FolderTreeIconRegularDuotone,
    "thin": FolderTreeIconThinDuotone,
  },
  "sharp": {
    "light": FolderTreeIconLightSharp,
    "regular": FolderTreeIconRegularSharp,
    "solid": FolderTreeIconSolidSharp,
    "thin": FolderTreeIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderTreeIconLightSharpDuotone,
    "regular": FolderTreeIconRegularSharpDuotone,
    "solid": FolderTreeIconSolidSharpDuotone,
    "thin": FolderTreeIconThinSharpDuotone,
  },
};

export const FolderTreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderArrowUpIconLight as FolderArrowUpIconLightClassic, FolderArrowUpIconRegular as FolderArrowUpIconRegularClassic, FolderArrowUpIconSolid as FolderArrowUpIconSolidClassic, FolderArrowUpIconThin as FolderArrowUpIconThinClassic } from "../static/classic/f.js";
import { FolderArrowUpIconDefault as FolderArrowUpIconDefaultDuotone, FolderArrowUpIconLight as FolderArrowUpIconLightDuotone, FolderArrowUpIconRegular as FolderArrowUpIconRegularDuotone, FolderArrowUpIconThin as FolderArrowUpIconThinDuotone } from "../static/duotone/f.js";
import { FolderArrowUpIconLight as FolderArrowUpIconLightSharp, FolderArrowUpIconRegular as FolderArrowUpIconRegularSharp, FolderArrowUpIconSolid as FolderArrowUpIconSolidSharp, FolderArrowUpIconThin as FolderArrowUpIconThinSharp } from "../static/sharp/f.js";
import { FolderArrowUpIconLight as FolderArrowUpIconLightSharpDuotone, FolderArrowUpIconRegular as FolderArrowUpIconRegularSharpDuotone, FolderArrowUpIconSolid as FolderArrowUpIconSolidSharpDuotone, FolderArrowUpIconThin as FolderArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderArrowUpIconLightClassic,
    "regular": FolderArrowUpIconRegularClassic,
    "solid": FolderArrowUpIconSolidClassic,
    "thin": FolderArrowUpIconThinClassic,
  },
  "duotone": {
    "default": FolderArrowUpIconDefaultDuotone,
    "light": FolderArrowUpIconLightDuotone,
    "regular": FolderArrowUpIconRegularDuotone,
    "thin": FolderArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": FolderArrowUpIconLightSharp,
    "regular": FolderArrowUpIconRegularSharp,
    "solid": FolderArrowUpIconSolidSharp,
    "thin": FolderArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderArrowUpIconLightSharpDuotone,
    "regular": FolderArrowUpIconRegularSharpDuotone,
    "solid": FolderArrowUpIconSolidSharpDuotone,
    "thin": FolderArrowUpIconThinSharpDuotone,
  },
};

export const FolderArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

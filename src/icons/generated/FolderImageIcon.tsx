import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderImageIconLight as FolderImageIconLightClassic, FolderImageIconRegular as FolderImageIconRegularClassic, FolderImageIconSolid as FolderImageIconSolidClassic, FolderImageIconThin as FolderImageIconThinClassic } from "../static/classic/f.js";
import { FolderImageIconDefault as FolderImageIconDefaultDuotone, FolderImageIconLight as FolderImageIconLightDuotone, FolderImageIconRegular as FolderImageIconRegularDuotone, FolderImageIconThin as FolderImageIconThinDuotone } from "../static/duotone/f.js";
import { FolderImageIconLight as FolderImageIconLightSharp, FolderImageIconRegular as FolderImageIconRegularSharp, FolderImageIconSolid as FolderImageIconSolidSharp, FolderImageIconThin as FolderImageIconThinSharp } from "../static/sharp/f.js";
import { FolderImageIconLight as FolderImageIconLightSharpDuotone, FolderImageIconRegular as FolderImageIconRegularSharpDuotone, FolderImageIconSolid as FolderImageIconSolidSharpDuotone, FolderImageIconThin as FolderImageIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderImageIconLightClassic,
    "regular": FolderImageIconRegularClassic,
    "solid": FolderImageIconSolidClassic,
    "thin": FolderImageIconThinClassic,
  },
  "duotone": {
    "default": FolderImageIconDefaultDuotone,
    "light": FolderImageIconLightDuotone,
    "regular": FolderImageIconRegularDuotone,
    "thin": FolderImageIconThinDuotone,
  },
  "sharp": {
    "light": FolderImageIconLightSharp,
    "regular": FolderImageIconRegularSharp,
    "solid": FolderImageIconSolidSharp,
    "thin": FolderImageIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderImageIconLightSharpDuotone,
    "regular": FolderImageIconRegularSharpDuotone,
    "solid": FolderImageIconSolidSharpDuotone,
    "thin": FolderImageIconThinSharpDuotone,
  },
};

export const FolderImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

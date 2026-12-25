import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderHeartIconLight as FolderHeartIconLightClassic, FolderHeartIconRegular as FolderHeartIconRegularClassic, FolderHeartIconSolid as FolderHeartIconSolidClassic, FolderHeartIconThin as FolderHeartIconThinClassic } from "../static/classic/f.js";
import { FolderHeartIconDefault as FolderHeartIconDefaultDuotone, FolderHeartIconLight as FolderHeartIconLightDuotone, FolderHeartIconRegular as FolderHeartIconRegularDuotone, FolderHeartIconThin as FolderHeartIconThinDuotone } from "../static/duotone/f.js";
import { FolderHeartIconLight as FolderHeartIconLightSharp, FolderHeartIconRegular as FolderHeartIconRegularSharp, FolderHeartIconSolid as FolderHeartIconSolidSharp, FolderHeartIconThin as FolderHeartIconThinSharp } from "../static/sharp/f.js";
import { FolderHeartIconLight as FolderHeartIconLightSharpDuotone, FolderHeartIconRegular as FolderHeartIconRegularSharpDuotone, FolderHeartIconSolid as FolderHeartIconSolidSharpDuotone, FolderHeartIconThin as FolderHeartIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderHeartIconLightClassic,
    "regular": FolderHeartIconRegularClassic,
    "solid": FolderHeartIconSolidClassic,
    "thin": FolderHeartIconThinClassic,
  },
  "duotone": {
    "default": FolderHeartIconDefaultDuotone,
    "light": FolderHeartIconLightDuotone,
    "regular": FolderHeartIconRegularDuotone,
    "thin": FolderHeartIconThinDuotone,
  },
  "sharp": {
    "light": FolderHeartIconLightSharp,
    "regular": FolderHeartIconRegularSharp,
    "solid": FolderHeartIconSolidSharp,
    "thin": FolderHeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderHeartIconLightSharpDuotone,
    "regular": FolderHeartIconRegularSharpDuotone,
    "solid": FolderHeartIconSolidSharpDuotone,
    "thin": FolderHeartIconThinSharpDuotone,
  },
};

export const FolderHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderCogIconLight as FolderCogIconLightClassic, FolderCogIconRegular as FolderCogIconRegularClassic, FolderCogIconSolid as FolderCogIconSolidClassic, FolderCogIconThin as FolderCogIconThinClassic } from "../static/classic/f.js";
import { FolderCogIconDefault as FolderCogIconDefaultDuotone, FolderCogIconLight as FolderCogIconLightDuotone, FolderCogIconRegular as FolderCogIconRegularDuotone, FolderCogIconThin as FolderCogIconThinDuotone } from "../static/duotone/f.js";
import { FolderCogIconLight as FolderCogIconLightSharp, FolderCogIconRegular as FolderCogIconRegularSharp, FolderCogIconSolid as FolderCogIconSolidSharp, FolderCogIconThin as FolderCogIconThinSharp } from "../static/sharp/f.js";
import { FolderCogIconLight as FolderCogIconLightSharpDuotone, FolderCogIconRegular as FolderCogIconRegularSharpDuotone, FolderCogIconSolid as FolderCogIconSolidSharpDuotone, FolderCogIconThin as FolderCogIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderCogIconLightClassic,
    "regular": FolderCogIconRegularClassic,
    "solid": FolderCogIconSolidClassic,
    "thin": FolderCogIconThinClassic,
  },
  "duotone": {
    "default": FolderCogIconDefaultDuotone,
    "light": FolderCogIconLightDuotone,
    "regular": FolderCogIconRegularDuotone,
    "thin": FolderCogIconThinDuotone,
  },
  "sharp": {
    "light": FolderCogIconLightSharp,
    "regular": FolderCogIconRegularSharp,
    "solid": FolderCogIconSolidSharp,
    "thin": FolderCogIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderCogIconLightSharpDuotone,
    "regular": FolderCogIconRegularSharpDuotone,
    "solid": FolderCogIconSolidSharpDuotone,
    "thin": FolderCogIconThinSharpDuotone,
  },
};

export const FolderCogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

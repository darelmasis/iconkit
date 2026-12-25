import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderGridIconLight as FolderGridIconLightClassic, FolderGridIconRegular as FolderGridIconRegularClassic, FolderGridIconSolid as FolderGridIconSolidClassic, FolderGridIconThin as FolderGridIconThinClassic } from "../static/classic/f.js";
import { FolderGridIconDefault as FolderGridIconDefaultDuotone, FolderGridIconLight as FolderGridIconLightDuotone, FolderGridIconRegular as FolderGridIconRegularDuotone, FolderGridIconThin as FolderGridIconThinDuotone } from "../static/duotone/f.js";
import { FolderGridIconLight as FolderGridIconLightSharp, FolderGridIconRegular as FolderGridIconRegularSharp, FolderGridIconSolid as FolderGridIconSolidSharp, FolderGridIconThin as FolderGridIconThinSharp } from "../static/sharp/f.js";
import { FolderGridIconLight as FolderGridIconLightSharpDuotone, FolderGridIconRegular as FolderGridIconRegularSharpDuotone, FolderGridIconSolid as FolderGridIconSolidSharpDuotone, FolderGridIconThin as FolderGridIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderGridIconLightClassic,
    "regular": FolderGridIconRegularClassic,
    "solid": FolderGridIconSolidClassic,
    "thin": FolderGridIconThinClassic,
  },
  "duotone": {
    "default": FolderGridIconDefaultDuotone,
    "light": FolderGridIconLightDuotone,
    "regular": FolderGridIconRegularDuotone,
    "thin": FolderGridIconThinDuotone,
  },
  "sharp": {
    "light": FolderGridIconLightSharp,
    "regular": FolderGridIconRegularSharp,
    "solid": FolderGridIconSolidSharp,
    "thin": FolderGridIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderGridIconLightSharpDuotone,
    "regular": FolderGridIconRegularSharpDuotone,
    "solid": FolderGridIconSolidSharpDuotone,
    "thin": FolderGridIconThinSharpDuotone,
  },
};

export const FolderGridIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

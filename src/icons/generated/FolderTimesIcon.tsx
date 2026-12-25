import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderTimesIconLight as FolderTimesIconLightClassic, FolderTimesIconRegular as FolderTimesIconRegularClassic, FolderTimesIconSolid as FolderTimesIconSolidClassic, FolderTimesIconThin as FolderTimesIconThinClassic } from "../static/classic/f.js";
import { FolderTimesIconDefault as FolderTimesIconDefaultDuotone, FolderTimesIconLight as FolderTimesIconLightDuotone, FolderTimesIconRegular as FolderTimesIconRegularDuotone, FolderTimesIconThin as FolderTimesIconThinDuotone } from "../static/duotone/f.js";
import { FolderTimesIconLight as FolderTimesIconLightSharp, FolderTimesIconRegular as FolderTimesIconRegularSharp, FolderTimesIconSolid as FolderTimesIconSolidSharp, FolderTimesIconThin as FolderTimesIconThinSharp } from "../static/sharp/f.js";
import { FolderTimesIconLight as FolderTimesIconLightSharpDuotone, FolderTimesIconRegular as FolderTimesIconRegularSharpDuotone, FolderTimesIconSolid as FolderTimesIconSolidSharpDuotone, FolderTimesIconThin as FolderTimesIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderTimesIconLightClassic,
    "regular": FolderTimesIconRegularClassic,
    "solid": FolderTimesIconSolidClassic,
    "thin": FolderTimesIconThinClassic,
  },
  "duotone": {
    "default": FolderTimesIconDefaultDuotone,
    "light": FolderTimesIconLightDuotone,
    "regular": FolderTimesIconRegularDuotone,
    "thin": FolderTimesIconThinDuotone,
  },
  "sharp": {
    "light": FolderTimesIconLightSharp,
    "regular": FolderTimesIconRegularSharp,
    "solid": FolderTimesIconSolidSharp,
    "thin": FolderTimesIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderTimesIconLightSharpDuotone,
    "regular": FolderTimesIconRegularSharpDuotone,
    "solid": FolderTimesIconSolidSharpDuotone,
    "thin": FolderTimesIconThinSharpDuotone,
  },
};

export const FolderTimesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

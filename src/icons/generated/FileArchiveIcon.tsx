import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileArchiveIconLight as FileArchiveIconLightClassic, FileArchiveIconRegular as FileArchiveIconRegularClassic, FileArchiveIconSolid as FileArchiveIconSolidClassic, FileArchiveIconThin as FileArchiveIconThinClassic } from "../static/classic/f.js";
import { FileArchiveIconDefault as FileArchiveIconDefaultDuotone, FileArchiveIconLight as FileArchiveIconLightDuotone, FileArchiveIconRegular as FileArchiveIconRegularDuotone, FileArchiveIconThin as FileArchiveIconThinDuotone } from "../static/duotone/f.js";
import { FileArchiveIconLight as FileArchiveIconLightSharp, FileArchiveIconRegular as FileArchiveIconRegularSharp, FileArchiveIconSolid as FileArchiveIconSolidSharp, FileArchiveIconThin as FileArchiveIconThinSharp } from "../static/sharp/f.js";
import { FileArchiveIconLight as FileArchiveIconLightSharpDuotone, FileArchiveIconRegular as FileArchiveIconRegularSharpDuotone, FileArchiveIconSolid as FileArchiveIconSolidSharpDuotone, FileArchiveIconThin as FileArchiveIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileArchiveIconLightClassic,
    "regular": FileArchiveIconRegularClassic,
    "solid": FileArchiveIconSolidClassic,
    "thin": FileArchiveIconThinClassic,
  },
  "duotone": {
    "default": FileArchiveIconDefaultDuotone,
    "light": FileArchiveIconLightDuotone,
    "regular": FileArchiveIconRegularDuotone,
    "thin": FileArchiveIconThinDuotone,
  },
  "sharp": {
    "light": FileArchiveIconLightSharp,
    "regular": FileArchiveIconRegularSharp,
    "solid": FileArchiveIconSolidSharp,
    "thin": FileArchiveIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileArchiveIconLightSharpDuotone,
    "regular": FileArchiveIconRegularSharpDuotone,
    "solid": FileArchiveIconSolidSharpDuotone,
    "thin": FileArchiveIconThinSharpDuotone,
  },
};

export const FileArchiveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

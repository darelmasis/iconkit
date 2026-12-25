import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileExcelIconLight as FileExcelIconLightClassic, FileExcelIconRegular as FileExcelIconRegularClassic, FileExcelIconSolid as FileExcelIconSolidClassic, FileExcelIconThin as FileExcelIconThinClassic } from "../static/classic/f.js";
import { FileExcelIconDefault as FileExcelIconDefaultDuotone, FileExcelIconLight as FileExcelIconLightDuotone, FileExcelIconRegular as FileExcelIconRegularDuotone, FileExcelIconThin as FileExcelIconThinDuotone } from "../static/duotone/f.js";
import { FileExcelIconLight as FileExcelIconLightSharp, FileExcelIconRegular as FileExcelIconRegularSharp, FileExcelIconSolid as FileExcelIconSolidSharp, FileExcelIconThin as FileExcelIconThinSharp } from "../static/sharp/f.js";
import { FileExcelIconLight as FileExcelIconLightSharpDuotone, FileExcelIconRegular as FileExcelIconRegularSharpDuotone, FileExcelIconSolid as FileExcelIconSolidSharpDuotone, FileExcelIconThin as FileExcelIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileExcelIconLightClassic,
    "regular": FileExcelIconRegularClassic,
    "solid": FileExcelIconSolidClassic,
    "thin": FileExcelIconThinClassic,
  },
  "duotone": {
    "default": FileExcelIconDefaultDuotone,
    "light": FileExcelIconLightDuotone,
    "regular": FileExcelIconRegularDuotone,
    "thin": FileExcelIconThinDuotone,
  },
  "sharp": {
    "light": FileExcelIconLightSharp,
    "regular": FileExcelIconRegularSharp,
    "solid": FileExcelIconSolidSharp,
    "thin": FileExcelIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileExcelIconLightSharpDuotone,
    "regular": FileExcelIconRegularSharpDuotone,
    "solid": FileExcelIconSolidSharpDuotone,
    "thin": FileExcelIconThinSharpDuotone,
  },
};

export const FileExcelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

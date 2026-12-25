import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileSpreadsheetIconLight as FileSpreadsheetIconLightClassic, FileSpreadsheetIconRegular as FileSpreadsheetIconRegularClassic, FileSpreadsheetIconSolid as FileSpreadsheetIconSolidClassic, FileSpreadsheetIconThin as FileSpreadsheetIconThinClassic } from "../static/classic/f.js";
import { FileSpreadsheetIconDefault as FileSpreadsheetIconDefaultDuotone, FileSpreadsheetIconLight as FileSpreadsheetIconLightDuotone, FileSpreadsheetIconRegular as FileSpreadsheetIconRegularDuotone, FileSpreadsheetIconThin as FileSpreadsheetIconThinDuotone } from "../static/duotone/f.js";
import { FileSpreadsheetIconLight as FileSpreadsheetIconLightSharp, FileSpreadsheetIconRegular as FileSpreadsheetIconRegularSharp, FileSpreadsheetIconSolid as FileSpreadsheetIconSolidSharp, FileSpreadsheetIconThin as FileSpreadsheetIconThinSharp } from "../static/sharp/f.js";
import { FileSpreadsheetIconLight as FileSpreadsheetIconLightSharpDuotone, FileSpreadsheetIconRegular as FileSpreadsheetIconRegularSharpDuotone, FileSpreadsheetIconSolid as FileSpreadsheetIconSolidSharpDuotone, FileSpreadsheetIconThin as FileSpreadsheetIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileSpreadsheetIconLightClassic,
    "regular": FileSpreadsheetIconRegularClassic,
    "solid": FileSpreadsheetIconSolidClassic,
    "thin": FileSpreadsheetIconThinClassic,
  },
  "duotone": {
    "default": FileSpreadsheetIconDefaultDuotone,
    "light": FileSpreadsheetIconLightDuotone,
    "regular": FileSpreadsheetIconRegularDuotone,
    "thin": FileSpreadsheetIconThinDuotone,
  },
  "sharp": {
    "light": FileSpreadsheetIconLightSharp,
    "regular": FileSpreadsheetIconRegularSharp,
    "solid": FileSpreadsheetIconSolidSharp,
    "thin": FileSpreadsheetIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileSpreadsheetIconLightSharpDuotone,
    "regular": FileSpreadsheetIconRegularSharpDuotone,
    "solid": FileSpreadsheetIconSolidSharpDuotone,
    "thin": FileSpreadsheetIconThinSharpDuotone,
  },
};

export const FileSpreadsheetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

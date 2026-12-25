import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileHtmlIconLight as FileHtmlIconLightClassic, FileHtmlIconRegular as FileHtmlIconRegularClassic, FileHtmlIconSolid as FileHtmlIconSolidClassic, FileHtmlIconThin as FileHtmlIconThinClassic } from "../static/classic/f.js";
import { FileHtmlIconDefault as FileHtmlIconDefaultDuotone, FileHtmlIconLight as FileHtmlIconLightDuotone, FileHtmlIconRegular as FileHtmlIconRegularDuotone, FileHtmlIconThin as FileHtmlIconThinDuotone } from "../static/duotone/f.js";
import { FileHtmlIconLight as FileHtmlIconLightSharp, FileHtmlIconRegular as FileHtmlIconRegularSharp, FileHtmlIconSolid as FileHtmlIconSolidSharp, FileHtmlIconThin as FileHtmlIconThinSharp } from "../static/sharp/f.js";
import { FileHtmlIconLight as FileHtmlIconLightSharpDuotone, FileHtmlIconRegular as FileHtmlIconRegularSharpDuotone, FileHtmlIconSolid as FileHtmlIconSolidSharpDuotone, FileHtmlIconThin as FileHtmlIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileHtmlIconLightClassic,
    "regular": FileHtmlIconRegularClassic,
    "solid": FileHtmlIconSolidClassic,
    "thin": FileHtmlIconThinClassic,
  },
  "duotone": {
    "default": FileHtmlIconDefaultDuotone,
    "light": FileHtmlIconLightDuotone,
    "regular": FileHtmlIconRegularDuotone,
    "thin": FileHtmlIconThinDuotone,
  },
  "sharp": {
    "light": FileHtmlIconLightSharp,
    "regular": FileHtmlIconRegularSharp,
    "solid": FileHtmlIconSolidSharp,
    "thin": FileHtmlIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileHtmlIconLightSharpDuotone,
    "regular": FileHtmlIconRegularSharpDuotone,
    "solid": FileHtmlIconSolidSharpDuotone,
    "thin": FileHtmlIconThinSharpDuotone,
  },
};

export const FileHtmlIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

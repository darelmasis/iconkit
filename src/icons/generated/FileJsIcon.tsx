import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileJsIconLight as FileJsIconLightClassic, FileJsIconRegular as FileJsIconRegularClassic, FileJsIconSolid as FileJsIconSolidClassic, FileJsIconThin as FileJsIconThinClassic } from "../static/classic/f.js";
import { FileJsIconDefault as FileJsIconDefaultDuotone, FileJsIconLight as FileJsIconLightDuotone, FileJsIconRegular as FileJsIconRegularDuotone, FileJsIconThin as FileJsIconThinDuotone } from "../static/duotone/f.js";
import { FileJsIconLight as FileJsIconLightSharp, FileJsIconRegular as FileJsIconRegularSharp, FileJsIconSolid as FileJsIconSolidSharp, FileJsIconThin as FileJsIconThinSharp } from "../static/sharp/f.js";
import { FileJsIconLight as FileJsIconLightSharpDuotone, FileJsIconRegular as FileJsIconRegularSharpDuotone, FileJsIconSolid as FileJsIconSolidSharpDuotone, FileJsIconThin as FileJsIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileJsIconLightClassic,
    "regular": FileJsIconRegularClassic,
    "solid": FileJsIconSolidClassic,
    "thin": FileJsIconThinClassic,
  },
  "duotone": {
    "default": FileJsIconDefaultDuotone,
    "light": FileJsIconLightDuotone,
    "regular": FileJsIconRegularDuotone,
    "thin": FileJsIconThinDuotone,
  },
  "sharp": {
    "light": FileJsIconLightSharp,
    "regular": FileJsIconRegularSharp,
    "solid": FileJsIconSolidSharp,
    "thin": FileJsIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileJsIconLightSharpDuotone,
    "regular": FileJsIconRegularSharpDuotone,
    "solid": FileJsIconSolidSharpDuotone,
    "thin": FileJsIconThinSharpDuotone,
  },
};

export const FileJsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileJpgIconLight as FileJpgIconLightClassic, FileJpgIconRegular as FileJpgIconRegularClassic, FileJpgIconSolid as FileJpgIconSolidClassic, FileJpgIconThin as FileJpgIconThinClassic } from "../static/classic/f.js";
import { FileJpgIconDefault as FileJpgIconDefaultDuotone, FileJpgIconLight as FileJpgIconLightDuotone, FileJpgIconRegular as FileJpgIconRegularDuotone, FileJpgIconThin as FileJpgIconThinDuotone } from "../static/duotone/f.js";
import { FileJpgIconLight as FileJpgIconLightSharp, FileJpgIconRegular as FileJpgIconRegularSharp, FileJpgIconSolid as FileJpgIconSolidSharp, FileJpgIconThin as FileJpgIconThinSharp } from "../static/sharp/f.js";
import { FileJpgIconLight as FileJpgIconLightSharpDuotone, FileJpgIconRegular as FileJpgIconRegularSharpDuotone, FileJpgIconSolid as FileJpgIconSolidSharpDuotone, FileJpgIconThin as FileJpgIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileJpgIconLightClassic,
    "regular": FileJpgIconRegularClassic,
    "solid": FileJpgIconSolidClassic,
    "thin": FileJpgIconThinClassic,
  },
  "duotone": {
    "default": FileJpgIconDefaultDuotone,
    "light": FileJpgIconLightDuotone,
    "regular": FileJpgIconRegularDuotone,
    "thin": FileJpgIconThinDuotone,
  },
  "sharp": {
    "light": FileJpgIconLightSharp,
    "regular": FileJpgIconRegularSharp,
    "solid": FileJpgIconSolidSharp,
    "thin": FileJpgIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileJpgIconLightSharpDuotone,
    "regular": FileJpgIconRegularSharpDuotone,
    "solid": FileJpgIconSolidSharpDuotone,
    "thin": FileJpgIconThinSharpDuotone,
  },
};

export const FileJpgIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

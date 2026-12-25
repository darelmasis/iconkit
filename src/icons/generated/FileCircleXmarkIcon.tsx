import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileCircleXmarkIconLight as FileCircleXmarkIconLightClassic, FileCircleXmarkIconRegular as FileCircleXmarkIconRegularClassic, FileCircleXmarkIconSolid as FileCircleXmarkIconSolidClassic, FileCircleXmarkIconThin as FileCircleXmarkIconThinClassic } from "../static/classic/f.js";
import { FileCircleXmarkIconDefault as FileCircleXmarkIconDefaultDuotone, FileCircleXmarkIconLight as FileCircleXmarkIconLightDuotone, FileCircleXmarkIconRegular as FileCircleXmarkIconRegularDuotone, FileCircleXmarkIconThin as FileCircleXmarkIconThinDuotone } from "../static/duotone/f.js";
import { FileCircleXmarkIconLight as FileCircleXmarkIconLightSharp, FileCircleXmarkIconRegular as FileCircleXmarkIconRegularSharp, FileCircleXmarkIconSolid as FileCircleXmarkIconSolidSharp, FileCircleXmarkIconThin as FileCircleXmarkIconThinSharp } from "../static/sharp/f.js";
import { FileCircleXmarkIconLight as FileCircleXmarkIconLightSharpDuotone, FileCircleXmarkIconRegular as FileCircleXmarkIconRegularSharpDuotone, FileCircleXmarkIconSolid as FileCircleXmarkIconSolidSharpDuotone, FileCircleXmarkIconThin as FileCircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileCircleXmarkIconLightClassic,
    "regular": FileCircleXmarkIconRegularClassic,
    "solid": FileCircleXmarkIconSolidClassic,
    "thin": FileCircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": FileCircleXmarkIconDefaultDuotone,
    "light": FileCircleXmarkIconLightDuotone,
    "regular": FileCircleXmarkIconRegularDuotone,
    "thin": FileCircleXmarkIconThinDuotone,
  },
  "sharp": {
    "light": FileCircleXmarkIconLightSharp,
    "regular": FileCircleXmarkIconRegularSharp,
    "solid": FileCircleXmarkIconSolidSharp,
    "thin": FileCircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileCircleXmarkIconLightSharpDuotone,
    "regular": FileCircleXmarkIconRegularSharpDuotone,
    "solid": FileCircleXmarkIconSolidSharpDuotone,
    "thin": FileCircleXmarkIconThinSharpDuotone,
  },
};

export const FileCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

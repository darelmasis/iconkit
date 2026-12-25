import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileCircleMinusIconLight as FileCircleMinusIconLightClassic, FileCircleMinusIconRegular as FileCircleMinusIconRegularClassic, FileCircleMinusIconSolid as FileCircleMinusIconSolidClassic, FileCircleMinusIconThin as FileCircleMinusIconThinClassic } from "../static/classic/f.js";
import { FileCircleMinusIconDefault as FileCircleMinusIconDefaultDuotone, FileCircleMinusIconLight as FileCircleMinusIconLightDuotone, FileCircleMinusIconRegular as FileCircleMinusIconRegularDuotone, FileCircleMinusIconThin as FileCircleMinusIconThinDuotone } from "../static/duotone/f.js";
import { FileCircleMinusIconLight as FileCircleMinusIconLightSharp, FileCircleMinusIconRegular as FileCircleMinusIconRegularSharp, FileCircleMinusIconSolid as FileCircleMinusIconSolidSharp, FileCircleMinusIconThin as FileCircleMinusIconThinSharp } from "../static/sharp/f.js";
import { FileCircleMinusIconLight as FileCircleMinusIconLightSharpDuotone, FileCircleMinusIconRegular as FileCircleMinusIconRegularSharpDuotone, FileCircleMinusIconSolid as FileCircleMinusIconSolidSharpDuotone, FileCircleMinusIconThin as FileCircleMinusIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileCircleMinusIconLightClassic,
    "regular": FileCircleMinusIconRegularClassic,
    "solid": FileCircleMinusIconSolidClassic,
    "thin": FileCircleMinusIconThinClassic,
  },
  "duotone": {
    "default": FileCircleMinusIconDefaultDuotone,
    "light": FileCircleMinusIconLightDuotone,
    "regular": FileCircleMinusIconRegularDuotone,
    "thin": FileCircleMinusIconThinDuotone,
  },
  "sharp": {
    "light": FileCircleMinusIconLightSharp,
    "regular": FileCircleMinusIconRegularSharp,
    "solid": FileCircleMinusIconSolidSharp,
    "thin": FileCircleMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileCircleMinusIconLightSharpDuotone,
    "regular": FileCircleMinusIconRegularSharpDuotone,
    "solid": FileCircleMinusIconSolidSharpDuotone,
    "thin": FileCircleMinusIconThinSharpDuotone,
  },
};

export const FileCircleMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

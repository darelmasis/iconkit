import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileMinusIconLight as FileMinusIconLightClassic, FileMinusIconRegular as FileMinusIconRegularClassic, FileMinusIconSolid as FileMinusIconSolidClassic, FileMinusIconThin as FileMinusIconThinClassic } from "../static/classic/f.js";
import { FileMinusIconDefault as FileMinusIconDefaultDuotone, FileMinusIconLight as FileMinusIconLightDuotone, FileMinusIconRegular as FileMinusIconRegularDuotone, FileMinusIconThin as FileMinusIconThinDuotone } from "../static/duotone/f.js";
import { FileMinusIconLight as FileMinusIconLightSharp, FileMinusIconRegular as FileMinusIconRegularSharp, FileMinusIconSolid as FileMinusIconSolidSharp, FileMinusIconThin as FileMinusIconThinSharp } from "../static/sharp/f.js";
import { FileMinusIconLight as FileMinusIconLightSharpDuotone, FileMinusIconRegular as FileMinusIconRegularSharpDuotone, FileMinusIconSolid as FileMinusIconSolidSharpDuotone, FileMinusIconThin as FileMinusIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FileMinusIconDuoSemibold as FileMinusIconDuoSemiboldUtility, FileMinusIconFillSemibold as FileMinusIconFillSemiboldUtility, FileMinusIconSemibold as FileMinusIconSemiboldUtility } from "../static/utility/f.js";
import { FileMinusIconSemibold as FileMinusIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileMinusIconLightClassic,
    "regular": FileMinusIconRegularClassic,
    "solid": FileMinusIconSolidClassic,
    "thin": FileMinusIconThinClassic,
  },
  "duotone": {
    "default": FileMinusIconDefaultDuotone,
    "light": FileMinusIconLightDuotone,
    "regular": FileMinusIconRegularDuotone,
    "thin": FileMinusIconThinDuotone,
  },
  "sharp": {
    "light": FileMinusIconLightSharp,
    "regular": FileMinusIconRegularSharp,
    "solid": FileMinusIconSolidSharp,
    "thin": FileMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileMinusIconLightSharpDuotone,
    "regular": FileMinusIconRegularSharpDuotone,
    "solid": FileMinusIconSolidSharpDuotone,
    "thin": FileMinusIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": FileMinusIconDuoSemiboldUtility,
    "fill-semibold": FileMinusIconFillSemiboldUtility,
    "semibold": FileMinusIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": FileMinusIconSemiboldWhiteboard,
  },
};

export const FileMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

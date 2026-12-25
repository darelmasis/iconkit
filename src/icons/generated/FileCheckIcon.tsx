import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileCheckIconLight as FileCheckIconLightClassic, FileCheckIconRegular as FileCheckIconRegularClassic, FileCheckIconSolid as FileCheckIconSolidClassic, FileCheckIconThin as FileCheckIconThinClassic } from "../static/classic/f.js";
import { FileCheckIconDefault as FileCheckIconDefaultDuotone, FileCheckIconLight as FileCheckIconLightDuotone, FileCheckIconRegular as FileCheckIconRegularDuotone, FileCheckIconThin as FileCheckIconThinDuotone } from "../static/duotone/f.js";
import { FileCheckIconLight as FileCheckIconLightSharp, FileCheckIconRegular as FileCheckIconRegularSharp, FileCheckIconSolid as FileCheckIconSolidSharp, FileCheckIconThin as FileCheckIconThinSharp } from "../static/sharp/f.js";
import { FileCheckIconLight as FileCheckIconLightSharpDuotone, FileCheckIconRegular as FileCheckIconRegularSharpDuotone, FileCheckIconSolid as FileCheckIconSolidSharpDuotone, FileCheckIconThin as FileCheckIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FileCheckIconDuoSemibold as FileCheckIconDuoSemiboldUtility, FileCheckIconFillSemibold as FileCheckIconFillSemiboldUtility, FileCheckIconSemibold as FileCheckIconSemiboldUtility } from "../static/utility/f.js";
import { FileCheckIconSemibold as FileCheckIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileCheckIconLightClassic,
    "regular": FileCheckIconRegularClassic,
    "solid": FileCheckIconSolidClassic,
    "thin": FileCheckIconThinClassic,
  },
  "duotone": {
    "default": FileCheckIconDefaultDuotone,
    "light": FileCheckIconLightDuotone,
    "regular": FileCheckIconRegularDuotone,
    "thin": FileCheckIconThinDuotone,
  },
  "sharp": {
    "light": FileCheckIconLightSharp,
    "regular": FileCheckIconRegularSharp,
    "solid": FileCheckIconSolidSharp,
    "thin": FileCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": FileCheckIconLightSharpDuotone,
    "regular": FileCheckIconRegularSharpDuotone,
    "solid": FileCheckIconSolidSharpDuotone,
    "thin": FileCheckIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": FileCheckIconDuoSemiboldUtility,
    "fill-semibold": FileCheckIconFillSemiboldUtility,
    "semibold": FileCheckIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": FileCheckIconSemiboldWhiteboard,
  },
};

export const FileCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

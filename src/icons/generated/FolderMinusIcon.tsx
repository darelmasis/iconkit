import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderMinusIconLight as FolderMinusIconLightClassic, FolderMinusIconRegular as FolderMinusIconRegularClassic, FolderMinusIconSolid as FolderMinusIconSolidClassic, FolderMinusIconThin as FolderMinusIconThinClassic } from "../static/classic/f.js";
import { FolderMinusIconDefault as FolderMinusIconDefaultDuotone, FolderMinusIconLight as FolderMinusIconLightDuotone, FolderMinusIconRegular as FolderMinusIconRegularDuotone, FolderMinusIconThin as FolderMinusIconThinDuotone } from "../static/duotone/f.js";
import { FolderMinusIconLight as FolderMinusIconLightSharp, FolderMinusIconRegular as FolderMinusIconRegularSharp, FolderMinusIconSolid as FolderMinusIconSolidSharp, FolderMinusIconThin as FolderMinusIconThinSharp } from "../static/sharp/f.js";
import { FolderMinusIconLight as FolderMinusIconLightSharpDuotone, FolderMinusIconRegular as FolderMinusIconRegularSharpDuotone, FolderMinusIconSolid as FolderMinusIconSolidSharpDuotone, FolderMinusIconThin as FolderMinusIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FolderMinusIconDuoSemibold as FolderMinusIconDuoSemiboldUtility, FolderMinusIconFillSemibold as FolderMinusIconFillSemiboldUtility, FolderMinusIconSemibold as FolderMinusIconSemiboldUtility } from "../static/utility/f.js";
import { FolderMinusIconSemibold as FolderMinusIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderMinusIconLightClassic,
    "regular": FolderMinusIconRegularClassic,
    "solid": FolderMinusIconSolidClassic,
    "thin": FolderMinusIconThinClassic,
  },
  "duotone": {
    "default": FolderMinusIconDefaultDuotone,
    "light": FolderMinusIconLightDuotone,
    "regular": FolderMinusIconRegularDuotone,
    "thin": FolderMinusIconThinDuotone,
  },
  "sharp": {
    "light": FolderMinusIconLightSharp,
    "regular": FolderMinusIconRegularSharp,
    "solid": FolderMinusIconSolidSharp,
    "thin": FolderMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderMinusIconLightSharpDuotone,
    "regular": FolderMinusIconRegularSharpDuotone,
    "solid": FolderMinusIconSolidSharpDuotone,
    "thin": FolderMinusIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": FolderMinusIconDuoSemiboldUtility,
    "fill-semibold": FolderMinusIconFillSemiboldUtility,
    "semibold": FolderMinusIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": FolderMinusIconSemiboldWhiteboard,
  },
};

export const FolderMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

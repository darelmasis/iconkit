import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderPlusIconLight as FolderPlusIconLightClassic, FolderPlusIconRegular as FolderPlusIconRegularClassic, FolderPlusIconSolid as FolderPlusIconSolidClassic, FolderPlusIconThin as FolderPlusIconThinClassic } from "../static/classic/f.js";
import { FolderPlusIconDefault as FolderPlusIconDefaultDuotone, FolderPlusIconLight as FolderPlusIconLightDuotone, FolderPlusIconRegular as FolderPlusIconRegularDuotone, FolderPlusIconThin as FolderPlusIconThinDuotone } from "../static/duotone/f.js";
import { FolderPlusIconLight as FolderPlusIconLightSharp, FolderPlusIconRegular as FolderPlusIconRegularSharp, FolderPlusIconSolid as FolderPlusIconSolidSharp, FolderPlusIconThin as FolderPlusIconThinSharp } from "../static/sharp/f.js";
import { FolderPlusIconLight as FolderPlusIconLightSharpDuotone, FolderPlusIconRegular as FolderPlusIconRegularSharpDuotone, FolderPlusIconSolid as FolderPlusIconSolidSharpDuotone, FolderPlusIconThin as FolderPlusIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FolderPlusIconDuoSemibold as FolderPlusIconDuoSemiboldUtility, FolderPlusIconFillSemibold as FolderPlusIconFillSemiboldUtility, FolderPlusIconSemibold as FolderPlusIconSemiboldUtility } from "../static/utility/f.js";
import { FolderPlusIconSemibold as FolderPlusIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderPlusIconLightClassic,
    "regular": FolderPlusIconRegularClassic,
    "solid": FolderPlusIconSolidClassic,
    "thin": FolderPlusIconThinClassic,
  },
  "duotone": {
    "default": FolderPlusIconDefaultDuotone,
    "light": FolderPlusIconLightDuotone,
    "regular": FolderPlusIconRegularDuotone,
    "thin": FolderPlusIconThinDuotone,
  },
  "sharp": {
    "light": FolderPlusIconLightSharp,
    "regular": FolderPlusIconRegularSharp,
    "solid": FolderPlusIconSolidSharp,
    "thin": FolderPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderPlusIconLightSharpDuotone,
    "regular": FolderPlusIconRegularSharpDuotone,
    "solid": FolderPlusIconSolidSharpDuotone,
    "thin": FolderPlusIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": FolderPlusIconDuoSemiboldUtility,
    "fill-semibold": FolderPlusIconFillSemiboldUtility,
    "semibold": FolderPlusIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": FolderPlusIconSemiboldWhiteboard,
  },
};

export const FolderPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

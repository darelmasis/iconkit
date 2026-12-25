import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FolderCheckIconLight as FolderCheckIconLightClassic, FolderCheckIconRegular as FolderCheckIconRegularClassic, FolderCheckIconSolid as FolderCheckIconSolidClassic, FolderCheckIconThin as FolderCheckIconThinClassic } from "../static/classic/f.js";
import { FolderCheckIconDefault as FolderCheckIconDefaultDuotone, FolderCheckIconLight as FolderCheckIconLightDuotone, FolderCheckIconRegular as FolderCheckIconRegularDuotone, FolderCheckIconThin as FolderCheckIconThinDuotone } from "../static/duotone/f.js";
import { FolderCheckIconLight as FolderCheckIconLightSharp, FolderCheckIconRegular as FolderCheckIconRegularSharp, FolderCheckIconSolid as FolderCheckIconSolidSharp, FolderCheckIconThin as FolderCheckIconThinSharp } from "../static/sharp/f.js";
import { FolderCheckIconLight as FolderCheckIconLightSharpDuotone, FolderCheckIconRegular as FolderCheckIconRegularSharpDuotone, FolderCheckIconSolid as FolderCheckIconSolidSharpDuotone, FolderCheckIconThin as FolderCheckIconThinSharpDuotone } from "../static/sharp-duotone/f.js";
import { FolderCheckIconDuoSemibold as FolderCheckIconDuoSemiboldUtility, FolderCheckIconFillSemibold as FolderCheckIconFillSemiboldUtility, FolderCheckIconSemibold as FolderCheckIconSemiboldUtility } from "../static/utility/f.js";
import { FolderCheckIconSemibold as FolderCheckIconSemiboldWhiteboard } from "../static/whiteboard/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FolderCheckIconLightClassic,
    "regular": FolderCheckIconRegularClassic,
    "solid": FolderCheckIconSolidClassic,
    "thin": FolderCheckIconThinClassic,
  },
  "duotone": {
    "default": FolderCheckIconDefaultDuotone,
    "light": FolderCheckIconLightDuotone,
    "regular": FolderCheckIconRegularDuotone,
    "thin": FolderCheckIconThinDuotone,
  },
  "sharp": {
    "light": FolderCheckIconLightSharp,
    "regular": FolderCheckIconRegularSharp,
    "solid": FolderCheckIconSolidSharp,
    "thin": FolderCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": FolderCheckIconLightSharpDuotone,
    "regular": FolderCheckIconRegularSharpDuotone,
    "solid": FolderCheckIconSolidSharpDuotone,
    "thin": FolderCheckIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": FolderCheckIconDuoSemiboldUtility,
    "fill-semibold": FolderCheckIconFillSemiboldUtility,
    "semibold": FolderCheckIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": FolderCheckIconSemiboldWhiteboard,
  },
};

export const FolderCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

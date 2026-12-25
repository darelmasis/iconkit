import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HardDriveIconLight as HardDriveIconLightClassic, HardDriveIconRegular as HardDriveIconRegularClassic, HardDriveIconSolid as HardDriveIconSolidClassic, HardDriveIconThin as HardDriveIconThinClassic } from "../static/classic/h.js";
import { HardDriveIconDefault as HardDriveIconDefaultDuotone, HardDriveIconLight as HardDriveIconLightDuotone, HardDriveIconRegular as HardDriveIconRegularDuotone, HardDriveIconThin as HardDriveIconThinDuotone } from "../static/duotone/h.js";
import { HardDriveIconLight as HardDriveIconLightSharp, HardDriveIconRegular as HardDriveIconRegularSharp, HardDriveIconSolid as HardDriveIconSolidSharp, HardDriveIconThin as HardDriveIconThinSharp } from "../static/sharp/h.js";
import { HardDriveIconLight as HardDriveIconLightSharpDuotone, HardDriveIconRegular as HardDriveIconRegularSharpDuotone, HardDriveIconSolid as HardDriveIconSolidSharpDuotone, HardDriveIconThin as HardDriveIconThinSharpDuotone } from "../static/sharp-duotone/h.js";
import { HardDriveIconDuoSemibold as HardDriveIconDuoSemiboldUtility, HardDriveIconFillSemibold as HardDriveIconFillSemiboldUtility, HardDriveIconSemibold as HardDriveIconSemiboldUtility } from "../static/utility/h.js";
import { HardDriveIconSemibold as HardDriveIconSemiboldWhiteboard } from "../static/whiteboard/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HardDriveIconLightClassic,
    "regular": HardDriveIconRegularClassic,
    "solid": HardDriveIconSolidClassic,
    "thin": HardDriveIconThinClassic,
  },
  "duotone": {
    "default": HardDriveIconDefaultDuotone,
    "light": HardDriveIconLightDuotone,
    "regular": HardDriveIconRegularDuotone,
    "thin": HardDriveIconThinDuotone,
  },
  "sharp": {
    "light": HardDriveIconLightSharp,
    "regular": HardDriveIconRegularSharp,
    "solid": HardDriveIconSolidSharp,
    "thin": HardDriveIconThinSharp,
  },
  "sharp-duotone": {
    "light": HardDriveIconLightSharpDuotone,
    "regular": HardDriveIconRegularSharpDuotone,
    "solid": HardDriveIconSolidSharpDuotone,
    "thin": HardDriveIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": HardDriveIconDuoSemiboldUtility,
    "fill-semibold": HardDriveIconFillSemiboldUtility,
    "semibold": HardDriveIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": HardDriveIconSemiboldWhiteboard,
  },
};

export const HardDriveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhoneVolumeIconLight as PhoneVolumeIconLightClassic, PhoneVolumeIconRegular as PhoneVolumeIconRegularClassic, PhoneVolumeIconSolid as PhoneVolumeIconSolidClassic, PhoneVolumeIconThin as PhoneVolumeIconThinClassic } from "../static/classic/p.js";
import { PhoneVolumeIconDefault as PhoneVolumeIconDefaultDuotone, PhoneVolumeIconLight as PhoneVolumeIconLightDuotone, PhoneVolumeIconRegular as PhoneVolumeIconRegularDuotone, PhoneVolumeIconThin as PhoneVolumeIconThinDuotone } from "../static/duotone/p.js";
import { PhoneVolumeIconRegular as PhoneVolumeIconRegularPixel } from "../static/pixel/p.js";
import { PhoneVolumeIconLight as PhoneVolumeIconLightSharp, PhoneVolumeIconRegular as PhoneVolumeIconRegularSharp, PhoneVolumeIconSolid as PhoneVolumeIconSolidSharp, PhoneVolumeIconThin as PhoneVolumeIconThinSharp } from "../static/sharp/p.js";
import { PhoneVolumeIconLight as PhoneVolumeIconLightSharpDuotone, PhoneVolumeIconRegular as PhoneVolumeIconRegularSharpDuotone, PhoneVolumeIconSolid as PhoneVolumeIconSolidSharpDuotone, PhoneVolumeIconThin as PhoneVolumeIconThinSharpDuotone } from "../static/sharp-duotone/p.js";
import { PhoneVolumeIconDuoSemibold as PhoneVolumeIconDuoSemiboldUtility, PhoneVolumeIconFillSemibold as PhoneVolumeIconFillSemiboldUtility, PhoneVolumeIconSemibold as PhoneVolumeIconSemiboldUtility } from "../static/utility/p.js";
import { PhoneVolumeIconSemibold as PhoneVolumeIconSemiboldWhiteboard } from "../static/whiteboard/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhoneVolumeIconLightClassic,
    "regular": PhoneVolumeIconRegularClassic,
    "solid": PhoneVolumeIconSolidClassic,
    "thin": PhoneVolumeIconThinClassic,
  },
  "duotone": {
    "default": PhoneVolumeIconDefaultDuotone,
    "light": PhoneVolumeIconLightDuotone,
    "regular": PhoneVolumeIconRegularDuotone,
    "thin": PhoneVolumeIconThinDuotone,
  },
  "pixel": {
    "regular": PhoneVolumeIconRegularPixel,
  },
  "sharp": {
    "light": PhoneVolumeIconLightSharp,
    "regular": PhoneVolumeIconRegularSharp,
    "solid": PhoneVolumeIconSolidSharp,
    "thin": PhoneVolumeIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhoneVolumeIconLightSharpDuotone,
    "regular": PhoneVolumeIconRegularSharpDuotone,
    "solid": PhoneVolumeIconSolidSharpDuotone,
    "thin": PhoneVolumeIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": PhoneVolumeIconDuoSemiboldUtility,
    "fill-semibold": PhoneVolumeIconFillSemiboldUtility,
    "semibold": PhoneVolumeIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": PhoneVolumeIconSemiboldWhiteboard,
  },
};

export const PhoneVolumeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

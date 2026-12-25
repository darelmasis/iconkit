import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VolumeOffIconLight as VolumeOffIconLightClassic, VolumeOffIconRegular as VolumeOffIconRegularClassic, VolumeOffIconSolid as VolumeOffIconSolidClassic, VolumeOffIconThin as VolumeOffIconThinClassic } from "../static/classic/v.js";
import { VolumeOffIconLight as VolumeOffIconLightDuotone, VolumeOffIconRegular as VolumeOffIconRegularDuotone, VolumeOffIconThin as VolumeOffIconThinDuotone } from "../static/duotone/v.js";
import { VolumeOffIconDuoRegular as VolumeOffIconDuoRegularJelly, VolumeOffIconFillRegular as VolumeOffIconFillRegularJelly, VolumeOffIconRegular as VolumeOffIconRegularJelly } from "../static/jelly/v.js";
import { VolumeOffIconLight as VolumeOffIconLightSharp, VolumeOffIconRegular as VolumeOffIconRegularSharp, VolumeOffIconSolid as VolumeOffIconSolidSharp, VolumeOffIconThin as VolumeOffIconThinSharp } from "../static/sharp/v.js";
import { VolumeOffIconLight as VolumeOffIconLightSharpDuotone, VolumeOffIconRegular as VolumeOffIconRegularSharpDuotone, VolumeOffIconThin as VolumeOffIconThinSharpDuotone } from "../static/sharp-duotone/v.js";
import { VolumeOffIconDuoSemibold as VolumeOffIconDuoSemiboldUtility, VolumeOffIconFillSemibold as VolumeOffIconFillSemiboldUtility, VolumeOffIconSemibold as VolumeOffIconSemiboldUtility } from "../static/utility/v.js";
import { VolumeOffIconSemibold as VolumeOffIconSemiboldWhiteboard } from "../static/whiteboard/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VolumeOffIconLightClassic,
    "regular": VolumeOffIconRegularClassic,
    "solid": VolumeOffIconSolidClassic,
    "thin": VolumeOffIconThinClassic,
  },
  "duotone": {
    "light": VolumeOffIconLightDuotone,
    "regular": VolumeOffIconRegularDuotone,
    "thin": VolumeOffIconThinDuotone,
  },
  "jelly": {
    "duo-regular": VolumeOffIconDuoRegularJelly,
    "fill-regular": VolumeOffIconFillRegularJelly,
    "regular": VolumeOffIconRegularJelly,
  },
  "sharp": {
    "light": VolumeOffIconLightSharp,
    "regular": VolumeOffIconRegularSharp,
    "solid": VolumeOffIconSolidSharp,
    "thin": VolumeOffIconThinSharp,
  },
  "sharp-duotone": {
    "light": VolumeOffIconLightSharpDuotone,
    "regular": VolumeOffIconRegularSharpDuotone,
    "thin": VolumeOffIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": VolumeOffIconDuoSemiboldUtility,
    "fill-semibold": VolumeOffIconFillSemiboldUtility,
    "semibold": VolumeOffIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": VolumeOffIconSemiboldWhiteboard,
  },
};

export const VolumeOffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

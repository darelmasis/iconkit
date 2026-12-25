import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VolumeDownIconLight as VolumeDownIconLightClassic, VolumeDownIconRegular as VolumeDownIconRegularClassic, VolumeDownIconSolid as VolumeDownIconSolidClassic, VolumeDownIconThin as VolumeDownIconThinClassic } from "../static/classic/v.js";
import { VolumeDownIconDefault as VolumeDownIconDefaultDuotone, VolumeDownIconLight as VolumeDownIconLightDuotone, VolumeDownIconRegular as VolumeDownIconRegularDuotone, VolumeDownIconThin as VolumeDownIconThinDuotone } from "../static/duotone/v.js";
import { VolumeDownIconDuoRegular as VolumeDownIconDuoRegularJelly, VolumeDownIconFillRegular as VolumeDownIconFillRegularJelly, VolumeDownIconRegular as VolumeDownIconRegularJelly } from "../static/jelly/v.js";
import { VolumeDownIconLight as VolumeDownIconLightSharp, VolumeDownIconRegular as VolumeDownIconRegularSharp, VolumeDownIconSolid as VolumeDownIconSolidSharp, VolumeDownIconThin as VolumeDownIconThinSharp } from "../static/sharp/v.js";
import { VolumeDownIconLight as VolumeDownIconLightSharpDuotone, VolumeDownIconRegular as VolumeDownIconRegularSharpDuotone, VolumeDownIconSolid as VolumeDownIconSolidSharpDuotone, VolumeDownIconThin as VolumeDownIconThinSharpDuotone } from "../static/sharp-duotone/v.js";
import { VolumeDownIconDuoSemibold as VolumeDownIconDuoSemiboldUtility, VolumeDownIconFillSemibold as VolumeDownIconFillSemiboldUtility, VolumeDownIconSemibold as VolumeDownIconSemiboldUtility } from "../static/utility/v.js";
import { VolumeDownIconSemibold as VolumeDownIconSemiboldWhiteboard } from "../static/whiteboard/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VolumeDownIconLightClassic,
    "regular": VolumeDownIconRegularClassic,
    "solid": VolumeDownIconSolidClassic,
    "thin": VolumeDownIconThinClassic,
  },
  "duotone": {
    "default": VolumeDownIconDefaultDuotone,
    "light": VolumeDownIconLightDuotone,
    "regular": VolumeDownIconRegularDuotone,
    "thin": VolumeDownIconThinDuotone,
  },
  "jelly": {
    "duo-regular": VolumeDownIconDuoRegularJelly,
    "fill-regular": VolumeDownIconFillRegularJelly,
    "regular": VolumeDownIconRegularJelly,
  },
  "sharp": {
    "light": VolumeDownIconLightSharp,
    "regular": VolumeDownIconRegularSharp,
    "solid": VolumeDownIconSolidSharp,
    "thin": VolumeDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": VolumeDownIconLightSharpDuotone,
    "regular": VolumeDownIconRegularSharpDuotone,
    "solid": VolumeDownIconSolidSharpDuotone,
    "thin": VolumeDownIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": VolumeDownIconDuoSemiboldUtility,
    "fill-semibold": VolumeDownIconFillSemiboldUtility,
    "semibold": VolumeDownIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": VolumeDownIconSemiboldWhiteboard,
  },
};

export const VolumeDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

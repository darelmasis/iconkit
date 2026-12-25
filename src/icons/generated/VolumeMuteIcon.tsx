import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VolumeMuteIconLight as VolumeMuteIconLightClassic, VolumeMuteIconRegular as VolumeMuteIconRegularClassic, VolumeMuteIconSolid as VolumeMuteIconSolidClassic, VolumeMuteIconThin as VolumeMuteIconThinClassic } from "../static/classic/v.js";
import { VolumeMuteIconDefault as VolumeMuteIconDefaultDuotone, VolumeMuteIconLight as VolumeMuteIconLightDuotone, VolumeMuteIconRegular as VolumeMuteIconRegularDuotone, VolumeMuteIconThin as VolumeMuteIconThinDuotone } from "../static/duotone/v.js";
import { VolumeMuteIconDuoRegular as VolumeMuteIconDuoRegularJelly, VolumeMuteIconFillRegular as VolumeMuteIconFillRegularJelly, VolumeMuteIconRegular as VolumeMuteIconRegularJelly } from "../static/jelly/v.js";
import { VolumeMuteIconLight as VolumeMuteIconLightSharp, VolumeMuteIconRegular as VolumeMuteIconRegularSharp, VolumeMuteIconSolid as VolumeMuteIconSolidSharp, VolumeMuteIconThin as VolumeMuteIconThinSharp } from "../static/sharp/v.js";
import { VolumeMuteIconLight as VolumeMuteIconLightSharpDuotone, VolumeMuteIconRegular as VolumeMuteIconRegularSharpDuotone, VolumeMuteIconSolid as VolumeMuteIconSolidSharpDuotone, VolumeMuteIconThin as VolumeMuteIconThinSharpDuotone } from "../static/sharp-duotone/v.js";
import { VolumeMuteIconDuoSemibold as VolumeMuteIconDuoSemiboldUtility, VolumeMuteIconFillSemibold as VolumeMuteIconFillSemiboldUtility, VolumeMuteIconSemibold as VolumeMuteIconSemiboldUtility } from "../static/utility/v.js";
import { VolumeMuteIconSemibold as VolumeMuteIconSemiboldWhiteboard } from "../static/whiteboard/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VolumeMuteIconLightClassic,
    "regular": VolumeMuteIconRegularClassic,
    "solid": VolumeMuteIconSolidClassic,
    "thin": VolumeMuteIconThinClassic,
  },
  "duotone": {
    "default": VolumeMuteIconDefaultDuotone,
    "light": VolumeMuteIconLightDuotone,
    "regular": VolumeMuteIconRegularDuotone,
    "thin": VolumeMuteIconThinDuotone,
  },
  "jelly": {
    "duo-regular": VolumeMuteIconDuoRegularJelly,
    "fill-regular": VolumeMuteIconFillRegularJelly,
    "regular": VolumeMuteIconRegularJelly,
  },
  "sharp": {
    "light": VolumeMuteIconLightSharp,
    "regular": VolumeMuteIconRegularSharp,
    "solid": VolumeMuteIconSolidSharp,
    "thin": VolumeMuteIconThinSharp,
  },
  "sharp-duotone": {
    "light": VolumeMuteIconLightSharpDuotone,
    "regular": VolumeMuteIconRegularSharpDuotone,
    "solid": VolumeMuteIconSolidSharpDuotone,
    "thin": VolumeMuteIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": VolumeMuteIconDuoSemiboldUtility,
    "fill-semibold": VolumeMuteIconFillSemiboldUtility,
    "semibold": VolumeMuteIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": VolumeMuteIconSemiboldWhiteboard,
  },
};

export const VolumeMuteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

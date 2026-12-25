import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeartMusicCameraBoltIconLight as HeartMusicCameraBoltIconLightClassic, HeartMusicCameraBoltIconRegular as HeartMusicCameraBoltIconRegularClassic, HeartMusicCameraBoltIconSolid as HeartMusicCameraBoltIconSolidClassic, HeartMusicCameraBoltIconThin as HeartMusicCameraBoltIconThinClassic } from "../static/classic/h.js";
import { HeartMusicCameraBoltIconDefault as HeartMusicCameraBoltIconDefaultDuotone, HeartMusicCameraBoltIconLight as HeartMusicCameraBoltIconLightDuotone, HeartMusicCameraBoltIconRegular as HeartMusicCameraBoltIconRegularDuotone, HeartMusicCameraBoltIconThin as HeartMusicCameraBoltIconThinDuotone } from "../static/duotone/h.js";
import { HeartMusicCameraBoltIconLight as HeartMusicCameraBoltIconLightSharp, HeartMusicCameraBoltIconRegular as HeartMusicCameraBoltIconRegularSharp, HeartMusicCameraBoltIconSolid as HeartMusicCameraBoltIconSolidSharp, HeartMusicCameraBoltIconThin as HeartMusicCameraBoltIconThinSharp } from "../static/sharp/h.js";
import { HeartMusicCameraBoltIconLight as HeartMusicCameraBoltIconLightSharpDuotone, HeartMusicCameraBoltIconRegular as HeartMusicCameraBoltIconRegularSharpDuotone, HeartMusicCameraBoltIconSolid as HeartMusicCameraBoltIconSolidSharpDuotone, HeartMusicCameraBoltIconThin as HeartMusicCameraBoltIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeartMusicCameraBoltIconLightClassic,
    "regular": HeartMusicCameraBoltIconRegularClassic,
    "solid": HeartMusicCameraBoltIconSolidClassic,
    "thin": HeartMusicCameraBoltIconThinClassic,
  },
  "duotone": {
    "default": HeartMusicCameraBoltIconDefaultDuotone,
    "light": HeartMusicCameraBoltIconLightDuotone,
    "regular": HeartMusicCameraBoltIconRegularDuotone,
    "thin": HeartMusicCameraBoltIconThinDuotone,
  },
  "sharp": {
    "light": HeartMusicCameraBoltIconLightSharp,
    "regular": HeartMusicCameraBoltIconRegularSharp,
    "solid": HeartMusicCameraBoltIconSolidSharp,
    "thin": HeartMusicCameraBoltIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeartMusicCameraBoltIconLightSharpDuotone,
    "regular": HeartMusicCameraBoltIconRegularSharpDuotone,
    "solid": HeartMusicCameraBoltIconSolidSharpDuotone,
    "thin": HeartMusicCameraBoltIconThinSharpDuotone,
  },
};

export const HeartMusicCameraBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

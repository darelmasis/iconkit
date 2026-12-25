import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VideoDownToLineIconLight as VideoDownToLineIconLightClassic, VideoDownToLineIconRegular as VideoDownToLineIconRegularClassic, VideoDownToLineIconSolid as VideoDownToLineIconSolidClassic, VideoDownToLineIconThin as VideoDownToLineIconThinClassic } from "../static/classic/v.js";
import { VideoDownToLineIconDefault as VideoDownToLineIconDefaultDuotone, VideoDownToLineIconLight as VideoDownToLineIconLightDuotone, VideoDownToLineIconRegular as VideoDownToLineIconRegularDuotone, VideoDownToLineIconThin as VideoDownToLineIconThinDuotone } from "../static/duotone/v.js";
import { VideoDownToLineIconLight as VideoDownToLineIconLightSharp, VideoDownToLineIconRegular as VideoDownToLineIconRegularSharp, VideoDownToLineIconSolid as VideoDownToLineIconSolidSharp, VideoDownToLineIconThin as VideoDownToLineIconThinSharp } from "../static/sharp/v.js";
import { VideoDownToLineIconLight as VideoDownToLineIconLightSharpDuotone, VideoDownToLineIconRegular as VideoDownToLineIconRegularSharpDuotone, VideoDownToLineIconSolid as VideoDownToLineIconSolidSharpDuotone, VideoDownToLineIconThin as VideoDownToLineIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VideoDownToLineIconLightClassic,
    "regular": VideoDownToLineIconRegularClassic,
    "solid": VideoDownToLineIconSolidClassic,
    "thin": VideoDownToLineIconThinClassic,
  },
  "duotone": {
    "default": VideoDownToLineIconDefaultDuotone,
    "light": VideoDownToLineIconLightDuotone,
    "regular": VideoDownToLineIconRegularDuotone,
    "thin": VideoDownToLineIconThinDuotone,
  },
  "sharp": {
    "light": VideoDownToLineIconLightSharp,
    "regular": VideoDownToLineIconRegularSharp,
    "solid": VideoDownToLineIconSolidSharp,
    "thin": VideoDownToLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": VideoDownToLineIconLightSharpDuotone,
    "regular": VideoDownToLineIconRegularSharpDuotone,
    "solid": VideoDownToLineIconSolidSharpDuotone,
    "thin": VideoDownToLineIconThinSharpDuotone,
  },
};

export const VideoDownToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

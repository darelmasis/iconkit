import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VideoQuestionIconLight as VideoQuestionIconLightClassic, VideoQuestionIconRegular as VideoQuestionIconRegularClassic, VideoQuestionIconSolid as VideoQuestionIconSolidClassic, VideoQuestionIconThin as VideoQuestionIconThinClassic } from "../static/classic/v.js";
import { VideoQuestionIconDefault as VideoQuestionIconDefaultDuotone, VideoQuestionIconLight as VideoQuestionIconLightDuotone, VideoQuestionIconRegular as VideoQuestionIconRegularDuotone, VideoQuestionIconThin as VideoQuestionIconThinDuotone } from "../static/duotone/v.js";
import { VideoQuestionIconLight as VideoQuestionIconLightSharp, VideoQuestionIconRegular as VideoQuestionIconRegularSharp, VideoQuestionIconSolid as VideoQuestionIconSolidSharp, VideoQuestionIconThin as VideoQuestionIconThinSharp } from "../static/sharp/v.js";
import { VideoQuestionIconLight as VideoQuestionIconLightSharpDuotone, VideoQuestionIconRegular as VideoQuestionIconRegularSharpDuotone, VideoQuestionIconSolid as VideoQuestionIconSolidSharpDuotone, VideoQuestionIconThin as VideoQuestionIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VideoQuestionIconLightClassic,
    "regular": VideoQuestionIconRegularClassic,
    "solid": VideoQuestionIconSolidClassic,
    "thin": VideoQuestionIconThinClassic,
  },
  "duotone": {
    "default": VideoQuestionIconDefaultDuotone,
    "light": VideoQuestionIconLightDuotone,
    "regular": VideoQuestionIconRegularDuotone,
    "thin": VideoQuestionIconThinDuotone,
  },
  "sharp": {
    "light": VideoQuestionIconLightSharp,
    "regular": VideoQuestionIconRegularSharp,
    "solid": VideoQuestionIconSolidSharp,
    "thin": VideoQuestionIconThinSharp,
  },
  "sharp-duotone": {
    "light": VideoQuestionIconLightSharpDuotone,
    "regular": VideoQuestionIconRegularSharpDuotone,
    "solid": VideoQuestionIconSolidSharpDuotone,
    "thin": VideoQuestionIconThinSharpDuotone,
  },
};

export const VideoQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

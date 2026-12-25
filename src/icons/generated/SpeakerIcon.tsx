import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SpeakerIconLight as SpeakerIconLightClassic, SpeakerIconRegular as SpeakerIconRegularClassic, SpeakerIconSolid as SpeakerIconSolidClassic, SpeakerIconThin as SpeakerIconThinClassic } from "../static/classic/s.js";
import { SpeakerIconDefault as SpeakerIconDefaultDuotone, SpeakerIconLight as SpeakerIconLightDuotone, SpeakerIconRegular as SpeakerIconRegularDuotone, SpeakerIconThin as SpeakerIconThinDuotone } from "../static/duotone/s.js";
import { SpeakerIconLight as SpeakerIconLightSharp, SpeakerIconRegular as SpeakerIconRegularSharp, SpeakerIconSolid as SpeakerIconSolidSharp, SpeakerIconThin as SpeakerIconThinSharp } from "../static/sharp/s.js";
import { SpeakerIconLight as SpeakerIconLightSharpDuotone, SpeakerIconRegular as SpeakerIconRegularSharpDuotone, SpeakerIconSolid as SpeakerIconSolidSharpDuotone, SpeakerIconThin as SpeakerIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SpeakerIconDuoSemibold as SpeakerIconDuoSemiboldUtility, SpeakerIconFillSemibold as SpeakerIconFillSemiboldUtility, SpeakerIconSemibold as SpeakerIconSemiboldUtility } from "../static/utility/s.js";
import { SpeakerIconSemibold as SpeakerIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SpeakerIconLightClassic,
    "regular": SpeakerIconRegularClassic,
    "solid": SpeakerIconSolidClassic,
    "thin": SpeakerIconThinClassic,
  },
  "duotone": {
    "default": SpeakerIconDefaultDuotone,
    "light": SpeakerIconLightDuotone,
    "regular": SpeakerIconRegularDuotone,
    "thin": SpeakerIconThinDuotone,
  },
  "sharp": {
    "light": SpeakerIconLightSharp,
    "regular": SpeakerIconRegularSharp,
    "solid": SpeakerIconSolidSharp,
    "thin": SpeakerIconThinSharp,
  },
  "sharp-duotone": {
    "light": SpeakerIconLightSharpDuotone,
    "regular": SpeakerIconRegularSharpDuotone,
    "solid": SpeakerIconSolidSharpDuotone,
    "thin": SpeakerIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": SpeakerIconDuoSemiboldUtility,
    "fill-semibold": SpeakerIconFillSemiboldUtility,
    "semibold": SpeakerIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": SpeakerIconSemiboldWhiteboard,
  },
};

export const SpeakerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

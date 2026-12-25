import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AirplayAudioIconLight as AirplayAudioIconLightClassic, AirplayAudioIconRegular as AirplayAudioIconRegularClassic, AirplayAudioIconSolid as AirplayAudioIconSolidClassic, AirplayAudioIconThin as AirplayAudioIconThinClassic } from "../static/classic/a.js";
import { AirplayAudioIconDefault as AirplayAudioIconDefaultDuotone, AirplayAudioIconLight as AirplayAudioIconLightDuotone, AirplayAudioIconRegular as AirplayAudioIconRegularDuotone, AirplayAudioIconThin as AirplayAudioIconThinDuotone } from "../static/duotone/a.js";
import { AirplayAudioIconLight as AirplayAudioIconLightSharp, AirplayAudioIconRegular as AirplayAudioIconRegularSharp, AirplayAudioIconSolid as AirplayAudioIconSolidSharp, AirplayAudioIconThin as AirplayAudioIconThinSharp } from "../static/sharp/a.js";
import { AirplayAudioIconLight as AirplayAudioIconLightSharpDuotone, AirplayAudioIconRegular as AirplayAudioIconRegularSharpDuotone, AirplayAudioIconSolid as AirplayAudioIconSolidSharpDuotone, AirplayAudioIconThin as AirplayAudioIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AirplayAudioIconLightClassic,
    "regular": AirplayAudioIconRegularClassic,
    "solid": AirplayAudioIconSolidClassic,
    "thin": AirplayAudioIconThinClassic,
  },
  "duotone": {
    "default": AirplayAudioIconDefaultDuotone,
    "light": AirplayAudioIconLightDuotone,
    "regular": AirplayAudioIconRegularDuotone,
    "thin": AirplayAudioIconThinDuotone,
  },
  "sharp": {
    "light": AirplayAudioIconLightSharp,
    "regular": AirplayAudioIconRegularSharp,
    "solid": AirplayAudioIconSolidSharp,
    "thin": AirplayAudioIconThinSharp,
  },
  "sharp-duotone": {
    "light": AirplayAudioIconLightSharpDuotone,
    "regular": AirplayAudioIconRegularSharpDuotone,
    "solid": AirplayAudioIconSolidSharpDuotone,
    "thin": AirplayAudioIconThinSharpDuotone,
  },
};

export const AirplayAudioIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

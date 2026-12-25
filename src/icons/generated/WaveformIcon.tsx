import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WaveformIconLight as WaveformIconLightClassic, WaveformIconRegular as WaveformIconRegularClassic, WaveformIconSolid as WaveformIconSolidClassic, WaveformIconThin as WaveformIconThinClassic } from "../static/classic/w.js";
import { WaveformIconLight as WaveformIconLightDuotone, WaveformIconRegular as WaveformIconRegularDuotone, WaveformIconThin as WaveformIconThinDuotone } from "../static/duotone/w.js";
import { WaveformIconLight as WaveformIconLightSharp, WaveformIconRegular as WaveformIconRegularSharp, WaveformIconSolid as WaveformIconSolidSharp, WaveformIconThin as WaveformIconThinSharp } from "../static/sharp/w.js";
import { WaveformIconLight as WaveformIconLightSharpDuotone, WaveformIconRegular as WaveformIconRegularSharpDuotone, WaveformIconThin as WaveformIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WaveformIconLightClassic,
    "regular": WaveformIconRegularClassic,
    "solid": WaveformIconSolidClassic,
    "thin": WaveformIconThinClassic,
  },
  "duotone": {
    "light": WaveformIconLightDuotone,
    "regular": WaveformIconRegularDuotone,
    "thin": WaveformIconThinDuotone,
  },
  "sharp": {
    "light": WaveformIconLightSharp,
    "regular": WaveformIconRegularSharp,
    "solid": WaveformIconSolidSharp,
    "thin": WaveformIconThinSharp,
  },
  "sharp-duotone": {
    "light": WaveformIconLightSharpDuotone,
    "regular": WaveformIconRegularSharpDuotone,
    "thin": WaveformIconThinSharpDuotone,
  },
};

export const WaveformIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

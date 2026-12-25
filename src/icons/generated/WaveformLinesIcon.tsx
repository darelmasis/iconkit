import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WaveformLinesIconLight as WaveformLinesIconLightClassic, WaveformLinesIconRegular as WaveformLinesIconRegularClassic, WaveformLinesIconSolid as WaveformLinesIconSolidClassic, WaveformLinesIconThin as WaveformLinesIconThinClassic } from "../static/classic/w.js";
import { WaveformLinesIconDefault as WaveformLinesIconDefaultDuotone, WaveformLinesIconLight as WaveformLinesIconLightDuotone, WaveformLinesIconRegular as WaveformLinesIconRegularDuotone, WaveformLinesIconThin as WaveformLinesIconThinDuotone } from "../static/duotone/w.js";
import { WaveformLinesIconLight as WaveformLinesIconLightSharp, WaveformLinesIconRegular as WaveformLinesIconRegularSharp, WaveformLinesIconSolid as WaveformLinesIconSolidSharp, WaveformLinesIconThin as WaveformLinesIconThinSharp } from "../static/sharp/w.js";
import { WaveformLinesIconLight as WaveformLinesIconLightSharpDuotone, WaveformLinesIconRegular as WaveformLinesIconRegularSharpDuotone, WaveformLinesIconSolid as WaveformLinesIconSolidSharpDuotone, WaveformLinesIconThin as WaveformLinesIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WaveformLinesIconLightClassic,
    "regular": WaveformLinesIconRegularClassic,
    "solid": WaveformLinesIconSolidClassic,
    "thin": WaveformLinesIconThinClassic,
  },
  "duotone": {
    "default": WaveformLinesIconDefaultDuotone,
    "light": WaveformLinesIconLightDuotone,
    "regular": WaveformLinesIconRegularDuotone,
    "thin": WaveformLinesIconThinDuotone,
  },
  "sharp": {
    "light": WaveformLinesIconLightSharp,
    "regular": WaveformLinesIconRegularSharp,
    "solid": WaveformLinesIconSolidSharp,
    "thin": WaveformLinesIconThinSharp,
  },
  "sharp-duotone": {
    "light": WaveformLinesIconLightSharpDuotone,
    "regular": WaveformLinesIconRegularSharpDuotone,
    "solid": WaveformLinesIconSolidSharpDuotone,
    "thin": WaveformLinesIconThinSharpDuotone,
  },
};

export const WaveformLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleWaveformLinesIconLight as CircleWaveformLinesIconLightClassic, CircleWaveformLinesIconRegular as CircleWaveformLinesIconRegularClassic, CircleWaveformLinesIconSolid as CircleWaveformLinesIconSolidClassic, CircleWaveformLinesIconThin as CircleWaveformLinesIconThinClassic } from "../static/classic/c.js";
import { CircleWaveformLinesIconDefault as CircleWaveformLinesIconDefaultDuotone, CircleWaveformLinesIconLight as CircleWaveformLinesIconLightDuotone, CircleWaveformLinesIconRegular as CircleWaveformLinesIconRegularDuotone, CircleWaveformLinesIconThin as CircleWaveformLinesIconThinDuotone } from "../static/duotone/c.js";
import { CircleWaveformLinesIconLight as CircleWaveformLinesIconLightSharp, CircleWaveformLinesIconRegular as CircleWaveformLinesIconRegularSharp, CircleWaveformLinesIconSolid as CircleWaveformLinesIconSolidSharp, CircleWaveformLinesIconThin as CircleWaveformLinesIconThinSharp } from "../static/sharp/c.js";
import { CircleWaveformLinesIconLight as CircleWaveformLinesIconLightSharpDuotone, CircleWaveformLinesIconRegular as CircleWaveformLinesIconRegularSharpDuotone, CircleWaveformLinesIconSolid as CircleWaveformLinesIconSolidSharpDuotone, CircleWaveformLinesIconThin as CircleWaveformLinesIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleWaveformLinesIconLightClassic,
    "regular": CircleWaveformLinesIconRegularClassic,
    "solid": CircleWaveformLinesIconSolidClassic,
    "thin": CircleWaveformLinesIconThinClassic,
  },
  "duotone": {
    "default": CircleWaveformLinesIconDefaultDuotone,
    "light": CircleWaveformLinesIconLightDuotone,
    "regular": CircleWaveformLinesIconRegularDuotone,
    "thin": CircleWaveformLinesIconThinDuotone,
  },
  "sharp": {
    "light": CircleWaveformLinesIconLightSharp,
    "regular": CircleWaveformLinesIconRegularSharp,
    "solid": CircleWaveformLinesIconSolidSharp,
    "thin": CircleWaveformLinesIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleWaveformLinesIconLightSharpDuotone,
    "regular": CircleWaveformLinesIconRegularSharpDuotone,
    "solid": CircleWaveformLinesIconSolidSharpDuotone,
    "thin": CircleWaveformLinesIconThinSharpDuotone,
  },
};

export const CircleWaveformLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

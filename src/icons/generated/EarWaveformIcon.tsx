import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EarWaveformIconLight as EarWaveformIconLightClassic, EarWaveformIconRegular as EarWaveformIconRegularClassic, EarWaveformIconSolid as EarWaveformIconSolidClassic, EarWaveformIconThin as EarWaveformIconThinClassic } from "../static/classic/e.js";
import { EarWaveformIconDefault as EarWaveformIconDefaultDuotone, EarWaveformIconLight as EarWaveformIconLightDuotone, EarWaveformIconRegular as EarWaveformIconRegularDuotone, EarWaveformIconThin as EarWaveformIconThinDuotone } from "../static/duotone/e.js";
import { EarWaveformIconLight as EarWaveformIconLightSharp, EarWaveformIconRegular as EarWaveformIconRegularSharp, EarWaveformIconSolid as EarWaveformIconSolidSharp, EarWaveformIconThin as EarWaveformIconThinSharp } from "../static/sharp/e.js";
import { EarWaveformIconLight as EarWaveformIconLightSharpDuotone, EarWaveformIconRegular as EarWaveformIconRegularSharpDuotone, EarWaveformIconSolid as EarWaveformIconSolidSharpDuotone, EarWaveformIconThin as EarWaveformIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EarWaveformIconLightClassic,
    "regular": EarWaveformIconRegularClassic,
    "solid": EarWaveformIconSolidClassic,
    "thin": EarWaveformIconThinClassic,
  },
  "duotone": {
    "default": EarWaveformIconDefaultDuotone,
    "light": EarWaveformIconLightDuotone,
    "regular": EarWaveformIconRegularDuotone,
    "thin": EarWaveformIconThinDuotone,
  },
  "sharp": {
    "light": EarWaveformIconLightSharp,
    "regular": EarWaveformIconRegularSharp,
    "solid": EarWaveformIconSolidSharp,
    "thin": EarWaveformIconThinSharp,
  },
  "sharp-duotone": {
    "light": EarWaveformIconLightSharpDuotone,
    "regular": EarWaveformIconRegularSharpDuotone,
    "solid": EarWaveformIconSolidSharpDuotone,
    "thin": EarWaveformIconThinSharpDuotone,
  },
};

export const EarWaveformIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

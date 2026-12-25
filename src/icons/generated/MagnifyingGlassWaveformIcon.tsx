import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MagnifyingGlassWaveformIconLight as MagnifyingGlassWaveformIconLightClassic, MagnifyingGlassWaveformIconRegular as MagnifyingGlassWaveformIconRegularClassic, MagnifyingGlassWaveformIconSolid as MagnifyingGlassWaveformIconSolidClassic, MagnifyingGlassWaveformIconThin as MagnifyingGlassWaveformIconThinClassic } from "../static/classic/m.js";
import { MagnifyingGlassWaveformIconDefault as MagnifyingGlassWaveformIconDefaultDuotone, MagnifyingGlassWaveformIconLight as MagnifyingGlassWaveformIconLightDuotone, MagnifyingGlassWaveformIconRegular as MagnifyingGlassWaveformIconRegularDuotone, MagnifyingGlassWaveformIconThin as MagnifyingGlassWaveformIconThinDuotone } from "../static/duotone/m.js";
import { MagnifyingGlassWaveformIconLight as MagnifyingGlassWaveformIconLightSharp, MagnifyingGlassWaveformIconRegular as MagnifyingGlassWaveformIconRegularSharp, MagnifyingGlassWaveformIconSolid as MagnifyingGlassWaveformIconSolidSharp, MagnifyingGlassWaveformIconThin as MagnifyingGlassWaveformIconThinSharp } from "../static/sharp/m.js";
import { MagnifyingGlassWaveformIconLight as MagnifyingGlassWaveformIconLightSharpDuotone, MagnifyingGlassWaveformIconRegular as MagnifyingGlassWaveformIconRegularSharpDuotone, MagnifyingGlassWaveformIconSolid as MagnifyingGlassWaveformIconSolidSharpDuotone, MagnifyingGlassWaveformIconThin as MagnifyingGlassWaveformIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MagnifyingGlassWaveformIconLightClassic,
    "regular": MagnifyingGlassWaveformIconRegularClassic,
    "solid": MagnifyingGlassWaveformIconSolidClassic,
    "thin": MagnifyingGlassWaveformIconThinClassic,
  },
  "duotone": {
    "default": MagnifyingGlassWaveformIconDefaultDuotone,
    "light": MagnifyingGlassWaveformIconLightDuotone,
    "regular": MagnifyingGlassWaveformIconRegularDuotone,
    "thin": MagnifyingGlassWaveformIconThinDuotone,
  },
  "sharp": {
    "light": MagnifyingGlassWaveformIconLightSharp,
    "regular": MagnifyingGlassWaveformIconRegularSharp,
    "solid": MagnifyingGlassWaveformIconSolidSharp,
    "thin": MagnifyingGlassWaveformIconThinSharp,
  },
  "sharp-duotone": {
    "light": MagnifyingGlassWaveformIconLightSharpDuotone,
    "regular": MagnifyingGlassWaveformIconRegularSharpDuotone,
    "solid": MagnifyingGlassWaveformIconSolidSharpDuotone,
    "thin": MagnifyingGlassWaveformIconThinSharpDuotone,
  },
};

export const MagnifyingGlassWaveformIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

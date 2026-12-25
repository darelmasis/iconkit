import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PhoneWaveformIconLight as PhoneWaveformIconLightClassic, PhoneWaveformIconRegular as PhoneWaveformIconRegularClassic, PhoneWaveformIconSolid as PhoneWaveformIconSolidClassic, PhoneWaveformIconThin as PhoneWaveformIconThinClassic } from "../static/classic/p.js";
import { PhoneWaveformIconDefault as PhoneWaveformIconDefaultDuotone, PhoneWaveformIconLight as PhoneWaveformIconLightDuotone, PhoneWaveformIconRegular as PhoneWaveformIconRegularDuotone, PhoneWaveformIconThin as PhoneWaveformIconThinDuotone } from "../static/duotone/p.js";
import { PhoneWaveformIconLight as PhoneWaveformIconLightSharp, PhoneWaveformIconRegular as PhoneWaveformIconRegularSharp, PhoneWaveformIconSolid as PhoneWaveformIconSolidSharp, PhoneWaveformIconThin as PhoneWaveformIconThinSharp } from "../static/sharp/p.js";
import { PhoneWaveformIconLight as PhoneWaveformIconLightSharpDuotone, PhoneWaveformIconRegular as PhoneWaveformIconRegularSharpDuotone, PhoneWaveformIconSolid as PhoneWaveformIconSolidSharpDuotone, PhoneWaveformIconThin as PhoneWaveformIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PhoneWaveformIconLightClassic,
    "regular": PhoneWaveformIconRegularClassic,
    "solid": PhoneWaveformIconSolidClassic,
    "thin": PhoneWaveformIconThinClassic,
  },
  "duotone": {
    "default": PhoneWaveformIconDefaultDuotone,
    "light": PhoneWaveformIconLightDuotone,
    "regular": PhoneWaveformIconRegularDuotone,
    "thin": PhoneWaveformIconThinDuotone,
  },
  "sharp": {
    "light": PhoneWaveformIconLightSharp,
    "regular": PhoneWaveformIconRegularSharp,
    "solid": PhoneWaveformIconSolidSharp,
    "thin": PhoneWaveformIconThinSharp,
  },
  "sharp-duotone": {
    "light": PhoneWaveformIconLightSharpDuotone,
    "regular": PhoneWaveformIconRegularSharpDuotone,
    "solid": PhoneWaveformIconSolidSharpDuotone,
    "thin": PhoneWaveformIconThinSharpDuotone,
  },
};

export const PhoneWaveformIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MicrophoneSignalMeterIconLight as MicrophoneSignalMeterIconLightClassic, MicrophoneSignalMeterIconRegular as MicrophoneSignalMeterIconRegularClassic, MicrophoneSignalMeterIconSolid as MicrophoneSignalMeterIconSolidClassic, MicrophoneSignalMeterIconThin as MicrophoneSignalMeterIconThinClassic } from "../static/classic/m.js";
import { MicrophoneSignalMeterIconDefault as MicrophoneSignalMeterIconDefaultDuotone, MicrophoneSignalMeterIconLight as MicrophoneSignalMeterIconLightDuotone, MicrophoneSignalMeterIconRegular as MicrophoneSignalMeterIconRegularDuotone, MicrophoneSignalMeterIconThin as MicrophoneSignalMeterIconThinDuotone } from "../static/duotone/m.js";
import { MicrophoneSignalMeterIconLight as MicrophoneSignalMeterIconLightSharp, MicrophoneSignalMeterIconRegular as MicrophoneSignalMeterIconRegularSharp, MicrophoneSignalMeterIconSolid as MicrophoneSignalMeterIconSolidSharp, MicrophoneSignalMeterIconThin as MicrophoneSignalMeterIconThinSharp } from "../static/sharp/m.js";
import { MicrophoneSignalMeterIconLight as MicrophoneSignalMeterIconLightSharpDuotone, MicrophoneSignalMeterIconRegular as MicrophoneSignalMeterIconRegularSharpDuotone, MicrophoneSignalMeterIconSolid as MicrophoneSignalMeterIconSolidSharpDuotone, MicrophoneSignalMeterIconThin as MicrophoneSignalMeterIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MicrophoneSignalMeterIconLightClassic,
    "regular": MicrophoneSignalMeterIconRegularClassic,
    "solid": MicrophoneSignalMeterIconSolidClassic,
    "thin": MicrophoneSignalMeterIconThinClassic,
  },
  "duotone": {
    "default": MicrophoneSignalMeterIconDefaultDuotone,
    "light": MicrophoneSignalMeterIconLightDuotone,
    "regular": MicrophoneSignalMeterIconRegularDuotone,
    "thin": MicrophoneSignalMeterIconThinDuotone,
  },
  "sharp": {
    "light": MicrophoneSignalMeterIconLightSharp,
    "regular": MicrophoneSignalMeterIconRegularSharp,
    "solid": MicrophoneSignalMeterIconSolidSharp,
    "thin": MicrophoneSignalMeterIconThinSharp,
  },
  "sharp-duotone": {
    "light": MicrophoneSignalMeterIconLightSharpDuotone,
    "regular": MicrophoneSignalMeterIconRegularSharpDuotone,
    "solid": MicrophoneSignalMeterIconSolidSharpDuotone,
    "thin": MicrophoneSignalMeterIconThinSharpDuotone,
  },
};

export const MicrophoneSignalMeterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

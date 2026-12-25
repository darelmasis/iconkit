import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MicrophoneAltIconLight as MicrophoneAltIconLightClassic, MicrophoneAltIconRegular as MicrophoneAltIconRegularClassic, MicrophoneAltIconSolid as MicrophoneAltIconSolidClassic, MicrophoneAltIconThin as MicrophoneAltIconThinClassic } from "../static/classic/m.js";
import { MicrophoneAltIconDefault as MicrophoneAltIconDefaultDuotone, MicrophoneAltIconLight as MicrophoneAltIconLightDuotone, MicrophoneAltIconRegular as MicrophoneAltIconRegularDuotone, MicrophoneAltIconThin as MicrophoneAltIconThinDuotone } from "../static/duotone/m.js";
import { MicrophoneAltIconLight as MicrophoneAltIconLightSharp, MicrophoneAltIconRegular as MicrophoneAltIconRegularSharp, MicrophoneAltIconSolid as MicrophoneAltIconSolidSharp, MicrophoneAltIconThin as MicrophoneAltIconThinSharp } from "../static/sharp/m.js";
import { MicrophoneAltIconLight as MicrophoneAltIconLightSharpDuotone, MicrophoneAltIconRegular as MicrophoneAltIconRegularSharpDuotone, MicrophoneAltIconSolid as MicrophoneAltIconSolidSharpDuotone, MicrophoneAltIconThin as MicrophoneAltIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MicrophoneAltIconLightClassic,
    "regular": MicrophoneAltIconRegularClassic,
    "solid": MicrophoneAltIconSolidClassic,
    "thin": MicrophoneAltIconThinClassic,
  },
  "duotone": {
    "default": MicrophoneAltIconDefaultDuotone,
    "light": MicrophoneAltIconLightDuotone,
    "regular": MicrophoneAltIconRegularDuotone,
    "thin": MicrophoneAltIconThinDuotone,
  },
  "sharp": {
    "light": MicrophoneAltIconLightSharp,
    "regular": MicrophoneAltIconRegularSharp,
    "solid": MicrophoneAltIconSolidSharp,
    "thin": MicrophoneAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": MicrophoneAltIconLightSharpDuotone,
    "regular": MicrophoneAltIconRegularSharpDuotone,
    "solid": MicrophoneAltIconSolidSharpDuotone,
    "thin": MicrophoneAltIconThinSharpDuotone,
  },
};

export const MicrophoneAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MicrophoneCircleXmarkIconLight as MicrophoneCircleXmarkIconLightClassic, MicrophoneCircleXmarkIconRegular as MicrophoneCircleXmarkIconRegularClassic, MicrophoneCircleXmarkIconSolid as MicrophoneCircleXmarkIconSolidClassic, MicrophoneCircleXmarkIconThin as MicrophoneCircleXmarkIconThinClassic } from "../static/classic/m.js";
import { MicrophoneCircleXmarkIconDefault as MicrophoneCircleXmarkIconDefaultDuotone, MicrophoneCircleXmarkIconLight as MicrophoneCircleXmarkIconLightDuotone, MicrophoneCircleXmarkIconRegular as MicrophoneCircleXmarkIconRegularDuotone, MicrophoneCircleXmarkIconThin as MicrophoneCircleXmarkIconThinDuotone } from "../static/duotone/m.js";
import { MicrophoneCircleXmarkIconLight as MicrophoneCircleXmarkIconLightSharp, MicrophoneCircleXmarkIconRegular as MicrophoneCircleXmarkIconRegularSharp, MicrophoneCircleXmarkIconSolid as MicrophoneCircleXmarkIconSolidSharp, MicrophoneCircleXmarkIconThin as MicrophoneCircleXmarkIconThinSharp } from "../static/sharp/m.js";
import { MicrophoneCircleXmarkIconLight as MicrophoneCircleXmarkIconLightSharpDuotone, MicrophoneCircleXmarkIconRegular as MicrophoneCircleXmarkIconRegularSharpDuotone, MicrophoneCircleXmarkIconSolid as MicrophoneCircleXmarkIconSolidSharpDuotone, MicrophoneCircleXmarkIconThin as MicrophoneCircleXmarkIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MicrophoneCircleXmarkIconLightClassic,
    "regular": MicrophoneCircleXmarkIconRegularClassic,
    "solid": MicrophoneCircleXmarkIconSolidClassic,
    "thin": MicrophoneCircleXmarkIconThinClassic,
  },
  "duotone": {
    "default": MicrophoneCircleXmarkIconDefaultDuotone,
    "light": MicrophoneCircleXmarkIconLightDuotone,
    "regular": MicrophoneCircleXmarkIconRegularDuotone,
    "thin": MicrophoneCircleXmarkIconThinDuotone,
  },
  "sharp": {
    "light": MicrophoneCircleXmarkIconLightSharp,
    "regular": MicrophoneCircleXmarkIconRegularSharp,
    "solid": MicrophoneCircleXmarkIconSolidSharp,
    "thin": MicrophoneCircleXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": MicrophoneCircleXmarkIconLightSharpDuotone,
    "regular": MicrophoneCircleXmarkIconRegularSharpDuotone,
    "solid": MicrophoneCircleXmarkIconSolidSharpDuotone,
    "thin": MicrophoneCircleXmarkIconThinSharpDuotone,
  },
};

export const MicrophoneCircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

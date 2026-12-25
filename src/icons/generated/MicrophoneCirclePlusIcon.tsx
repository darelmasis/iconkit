import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MicrophoneCirclePlusIconLight as MicrophoneCirclePlusIconLightClassic, MicrophoneCirclePlusIconRegular as MicrophoneCirclePlusIconRegularClassic, MicrophoneCirclePlusIconSolid as MicrophoneCirclePlusIconSolidClassic, MicrophoneCirclePlusIconThin as MicrophoneCirclePlusIconThinClassic } from "../static/classic/m.js";
import { MicrophoneCirclePlusIconDefault as MicrophoneCirclePlusIconDefaultDuotone, MicrophoneCirclePlusIconLight as MicrophoneCirclePlusIconLightDuotone, MicrophoneCirclePlusIconRegular as MicrophoneCirclePlusIconRegularDuotone, MicrophoneCirclePlusIconThin as MicrophoneCirclePlusIconThinDuotone } from "../static/duotone/m.js";
import { MicrophoneCirclePlusIconLight as MicrophoneCirclePlusIconLightSharp, MicrophoneCirclePlusIconRegular as MicrophoneCirclePlusIconRegularSharp, MicrophoneCirclePlusIconSolid as MicrophoneCirclePlusIconSolidSharp, MicrophoneCirclePlusIconThin as MicrophoneCirclePlusIconThinSharp } from "../static/sharp/m.js";
import { MicrophoneCirclePlusIconLight as MicrophoneCirclePlusIconLightSharpDuotone, MicrophoneCirclePlusIconRegular as MicrophoneCirclePlusIconRegularSharpDuotone, MicrophoneCirclePlusIconSolid as MicrophoneCirclePlusIconSolidSharpDuotone, MicrophoneCirclePlusIconThin as MicrophoneCirclePlusIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MicrophoneCirclePlusIconLightClassic,
    "regular": MicrophoneCirclePlusIconRegularClassic,
    "solid": MicrophoneCirclePlusIconSolidClassic,
    "thin": MicrophoneCirclePlusIconThinClassic,
  },
  "duotone": {
    "default": MicrophoneCirclePlusIconDefaultDuotone,
    "light": MicrophoneCirclePlusIconLightDuotone,
    "regular": MicrophoneCirclePlusIconRegularDuotone,
    "thin": MicrophoneCirclePlusIconThinDuotone,
  },
  "sharp": {
    "light": MicrophoneCirclePlusIconLightSharp,
    "regular": MicrophoneCirclePlusIconRegularSharp,
    "solid": MicrophoneCirclePlusIconSolidSharp,
    "thin": MicrophoneCirclePlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": MicrophoneCirclePlusIconLightSharpDuotone,
    "regular": MicrophoneCirclePlusIconRegularSharpDuotone,
    "solid": MicrophoneCirclePlusIconSolidSharpDuotone,
    "thin": MicrophoneCirclePlusIconThinSharpDuotone,
  },
};

export const MicrophoneCirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

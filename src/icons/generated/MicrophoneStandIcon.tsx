import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MicrophoneStandIconLight as MicrophoneStandIconLightClassic, MicrophoneStandIconRegular as MicrophoneStandIconRegularClassic, MicrophoneStandIconSolid as MicrophoneStandIconSolidClassic, MicrophoneStandIconThin as MicrophoneStandIconThinClassic } from "../static/classic/m.js";
import { MicrophoneStandIconDefault as MicrophoneStandIconDefaultDuotone, MicrophoneStandIconLight as MicrophoneStandIconLightDuotone, MicrophoneStandIconRegular as MicrophoneStandIconRegularDuotone, MicrophoneStandIconThin as MicrophoneStandIconThinDuotone } from "../static/duotone/m.js";
import { MicrophoneStandIconLight as MicrophoneStandIconLightSharp, MicrophoneStandIconRegular as MicrophoneStandIconRegularSharp, MicrophoneStandIconSolid as MicrophoneStandIconSolidSharp, MicrophoneStandIconThin as MicrophoneStandIconThinSharp } from "../static/sharp/m.js";
import { MicrophoneStandIconLight as MicrophoneStandIconLightSharpDuotone, MicrophoneStandIconRegular as MicrophoneStandIconRegularSharpDuotone, MicrophoneStandIconSolid as MicrophoneStandIconSolidSharpDuotone, MicrophoneStandIconThin as MicrophoneStandIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MicrophoneStandIconLightClassic,
    "regular": MicrophoneStandIconRegularClassic,
    "solid": MicrophoneStandIconSolidClassic,
    "thin": MicrophoneStandIconThinClassic,
  },
  "duotone": {
    "default": MicrophoneStandIconDefaultDuotone,
    "light": MicrophoneStandIconLightDuotone,
    "regular": MicrophoneStandIconRegularDuotone,
    "thin": MicrophoneStandIconThinDuotone,
  },
  "sharp": {
    "light": MicrophoneStandIconLightSharp,
    "regular": MicrophoneStandIconRegularSharp,
    "solid": MicrophoneStandIconSolidSharp,
    "thin": MicrophoneStandIconThinSharp,
  },
  "sharp-duotone": {
    "light": MicrophoneStandIconLightSharpDuotone,
    "regular": MicrophoneStandIconRegularSharpDuotone,
    "solid": MicrophoneStandIconSolidSharpDuotone,
    "thin": MicrophoneStandIconThinSharpDuotone,
  },
};

export const MicrophoneStandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

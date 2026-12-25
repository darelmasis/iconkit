import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ComputerSpeakerIconLight as ComputerSpeakerIconLightClassic, ComputerSpeakerIconRegular as ComputerSpeakerIconRegularClassic, ComputerSpeakerIconSolid as ComputerSpeakerIconSolidClassic, ComputerSpeakerIconThin as ComputerSpeakerIconThinClassic } from "../static/classic/c.js";
import { ComputerSpeakerIconDefault as ComputerSpeakerIconDefaultDuotone, ComputerSpeakerIconLight as ComputerSpeakerIconLightDuotone, ComputerSpeakerIconRegular as ComputerSpeakerIconRegularDuotone, ComputerSpeakerIconThin as ComputerSpeakerIconThinDuotone } from "../static/duotone/c.js";
import { ComputerSpeakerIconLight as ComputerSpeakerIconLightSharp, ComputerSpeakerIconRegular as ComputerSpeakerIconRegularSharp, ComputerSpeakerIconSolid as ComputerSpeakerIconSolidSharp, ComputerSpeakerIconThin as ComputerSpeakerIconThinSharp } from "../static/sharp/c.js";
import { ComputerSpeakerIconLight as ComputerSpeakerIconLightSharpDuotone, ComputerSpeakerIconRegular as ComputerSpeakerIconRegularSharpDuotone, ComputerSpeakerIconSolid as ComputerSpeakerIconSolidSharpDuotone, ComputerSpeakerIconThin as ComputerSpeakerIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ComputerSpeakerIconLightClassic,
    "regular": ComputerSpeakerIconRegularClassic,
    "solid": ComputerSpeakerIconSolidClassic,
    "thin": ComputerSpeakerIconThinClassic,
  },
  "duotone": {
    "default": ComputerSpeakerIconDefaultDuotone,
    "light": ComputerSpeakerIconLightDuotone,
    "regular": ComputerSpeakerIconRegularDuotone,
    "thin": ComputerSpeakerIconThinDuotone,
  },
  "sharp": {
    "light": ComputerSpeakerIconLightSharp,
    "regular": ComputerSpeakerIconRegularSharp,
    "solid": ComputerSpeakerIconSolidSharp,
    "thin": ComputerSpeakerIconThinSharp,
  },
  "sharp-duotone": {
    "light": ComputerSpeakerIconLightSharpDuotone,
    "regular": ComputerSpeakerIconRegularSharpDuotone,
    "solid": ComputerSpeakerIconSolidSharpDuotone,
    "thin": ComputerSpeakerIconThinSharpDuotone,
  },
};

export const ComputerSpeakerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MicrophoneAltSlashIconLight as MicrophoneAltSlashIconLightClassic, MicrophoneAltSlashIconRegular as MicrophoneAltSlashIconRegularClassic, MicrophoneAltSlashIconSolid as MicrophoneAltSlashIconSolidClassic, MicrophoneAltSlashIconThin as MicrophoneAltSlashIconThinClassic } from "../static/classic/m.js";
import { MicrophoneAltSlashIconDefault as MicrophoneAltSlashIconDefaultDuotone, MicrophoneAltSlashIconLight as MicrophoneAltSlashIconLightDuotone, MicrophoneAltSlashIconRegular as MicrophoneAltSlashIconRegularDuotone, MicrophoneAltSlashIconThin as MicrophoneAltSlashIconThinDuotone } from "../static/duotone/m.js";
import { MicrophoneAltSlashIconLight as MicrophoneAltSlashIconLightSharp, MicrophoneAltSlashIconRegular as MicrophoneAltSlashIconRegularSharp, MicrophoneAltSlashIconSolid as MicrophoneAltSlashIconSolidSharp, MicrophoneAltSlashIconThin as MicrophoneAltSlashIconThinSharp } from "../static/sharp/m.js";
import { MicrophoneAltSlashIconLight as MicrophoneAltSlashIconLightSharpDuotone, MicrophoneAltSlashIconRegular as MicrophoneAltSlashIconRegularSharpDuotone, MicrophoneAltSlashIconSolid as MicrophoneAltSlashIconSolidSharpDuotone, MicrophoneAltSlashIconThin as MicrophoneAltSlashIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MicrophoneAltSlashIconLightClassic,
    "regular": MicrophoneAltSlashIconRegularClassic,
    "solid": MicrophoneAltSlashIconSolidClassic,
    "thin": MicrophoneAltSlashIconThinClassic,
  },
  "duotone": {
    "default": MicrophoneAltSlashIconDefaultDuotone,
    "light": MicrophoneAltSlashIconLightDuotone,
    "regular": MicrophoneAltSlashIconRegularDuotone,
    "thin": MicrophoneAltSlashIconThinDuotone,
  },
  "sharp": {
    "light": MicrophoneAltSlashIconLightSharp,
    "regular": MicrophoneAltSlashIconRegularSharp,
    "solid": MicrophoneAltSlashIconSolidSharp,
    "thin": MicrophoneAltSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": MicrophoneAltSlashIconLightSharpDuotone,
    "regular": MicrophoneAltSlashIconRegularSharpDuotone,
    "solid": MicrophoneAltSlashIconSolidSharpDuotone,
    "thin": MicrophoneAltSlashIconThinSharpDuotone,
  },
};

export const MicrophoneAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

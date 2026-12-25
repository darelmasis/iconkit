import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SignalStreamSlashIconLight as SignalStreamSlashIconLightClassic, SignalStreamSlashIconRegular as SignalStreamSlashIconRegularClassic, SignalStreamSlashIconSolid as SignalStreamSlashIconSolidClassic, SignalStreamSlashIconThin as SignalStreamSlashIconThinClassic } from "../static/classic/s.js";
import { SignalStreamSlashIconDefault as SignalStreamSlashIconDefaultDuotone, SignalStreamSlashIconLight as SignalStreamSlashIconLightDuotone, SignalStreamSlashIconRegular as SignalStreamSlashIconRegularDuotone, SignalStreamSlashIconThin as SignalStreamSlashIconThinDuotone } from "../static/duotone/s.js";
import { SignalStreamSlashIconLight as SignalStreamSlashIconLightSharp, SignalStreamSlashIconRegular as SignalStreamSlashIconRegularSharp, SignalStreamSlashIconSolid as SignalStreamSlashIconSolidSharp, SignalStreamSlashIconThin as SignalStreamSlashIconThinSharp } from "../static/sharp/s.js";
import { SignalStreamSlashIconLight as SignalStreamSlashIconLightSharpDuotone, SignalStreamSlashIconRegular as SignalStreamSlashIconRegularSharpDuotone, SignalStreamSlashIconSolid as SignalStreamSlashIconSolidSharpDuotone, SignalStreamSlashIconThin as SignalStreamSlashIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SignalStreamSlashIconLightClassic,
    "regular": SignalStreamSlashIconRegularClassic,
    "solid": SignalStreamSlashIconSolidClassic,
    "thin": SignalStreamSlashIconThinClassic,
  },
  "duotone": {
    "default": SignalStreamSlashIconDefaultDuotone,
    "light": SignalStreamSlashIconLightDuotone,
    "regular": SignalStreamSlashIconRegularDuotone,
    "thin": SignalStreamSlashIconThinDuotone,
  },
  "sharp": {
    "light": SignalStreamSlashIconLightSharp,
    "regular": SignalStreamSlashIconRegularSharp,
    "solid": SignalStreamSlashIconSolidSharp,
    "thin": SignalStreamSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": SignalStreamSlashIconLightSharpDuotone,
    "regular": SignalStreamSlashIconRegularSharpDuotone,
    "solid": SignalStreamSlashIconSolidSharpDuotone,
    "thin": SignalStreamSlashIconThinSharpDuotone,
  },
};

export const SignalStreamSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

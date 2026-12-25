import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SignalSlashIconLight as SignalSlashIconLightClassic, SignalSlashIconRegular as SignalSlashIconRegularClassic, SignalSlashIconSolid as SignalSlashIconSolidClassic, SignalSlashIconThin as SignalSlashIconThinClassic } from "../static/classic/s.js";
import { SignalSlashIconDefault as SignalSlashIconDefaultDuotone, SignalSlashIconLight as SignalSlashIconLightDuotone, SignalSlashIconRegular as SignalSlashIconRegularDuotone, SignalSlashIconThin as SignalSlashIconThinDuotone } from "../static/duotone/s.js";
import { SignalSlashIconLight as SignalSlashIconLightSharp, SignalSlashIconRegular as SignalSlashIconRegularSharp, SignalSlashIconSolid as SignalSlashIconSolidSharp, SignalSlashIconThin as SignalSlashIconThinSharp } from "../static/sharp/s.js";
import { SignalSlashIconLight as SignalSlashIconLightSharpDuotone, SignalSlashIconRegular as SignalSlashIconRegularSharpDuotone, SignalSlashIconSolid as SignalSlashIconSolidSharpDuotone, SignalSlashIconThin as SignalSlashIconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { SignalSlashIconDuoSemibold as SignalSlashIconDuoSemiboldUtility, SignalSlashIconFillSemibold as SignalSlashIconFillSemiboldUtility, SignalSlashIconSemibold as SignalSlashIconSemiboldUtility } from "../static/utility/s.js";
import { SignalSlashIconSemibold as SignalSlashIconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SignalSlashIconLightClassic,
    "regular": SignalSlashIconRegularClassic,
    "solid": SignalSlashIconSolidClassic,
    "thin": SignalSlashIconThinClassic,
  },
  "duotone": {
    "default": SignalSlashIconDefaultDuotone,
    "light": SignalSlashIconLightDuotone,
    "regular": SignalSlashIconRegularDuotone,
    "thin": SignalSlashIconThinDuotone,
  },
  "sharp": {
    "light": SignalSlashIconLightSharp,
    "regular": SignalSlashIconRegularSharp,
    "solid": SignalSlashIconSolidSharp,
    "thin": SignalSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": SignalSlashIconLightSharpDuotone,
    "regular": SignalSlashIconRegularSharpDuotone,
    "solid": SignalSlashIconSolidSharpDuotone,
    "thin": SignalSlashIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": SignalSlashIconDuoSemiboldUtility,
    "fill-semibold": SignalSlashIconFillSemiboldUtility,
    "semibold": SignalSlashIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": SignalSlashIconSemiboldWhiteboard,
  },
};

export const SignalSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

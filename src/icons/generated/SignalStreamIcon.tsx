import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SignalStreamIconLight as SignalStreamIconLightClassic, SignalStreamIconRegular as SignalStreamIconRegularClassic, SignalStreamIconSolid as SignalStreamIconSolidClassic, SignalStreamIconThin as SignalStreamIconThinClassic } from "../static/classic/s.js";
import { SignalStreamIconDefault as SignalStreamIconDefaultDuotone, SignalStreamIconLight as SignalStreamIconLightDuotone, SignalStreamIconRegular as SignalStreamIconRegularDuotone, SignalStreamIconThin as SignalStreamIconThinDuotone } from "../static/duotone/s.js";
import { SignalStreamIconLight as SignalStreamIconLightSharp, SignalStreamIconRegular as SignalStreamIconRegularSharp, SignalStreamIconSolid as SignalStreamIconSolidSharp, SignalStreamIconThin as SignalStreamIconThinSharp } from "../static/sharp/s.js";
import { SignalStreamIconLight as SignalStreamIconLightSharpDuotone, SignalStreamIconRegular as SignalStreamIconRegularSharpDuotone, SignalStreamIconSolid as SignalStreamIconSolidSharpDuotone, SignalStreamIconThin as SignalStreamIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SignalStreamIconLightClassic,
    "regular": SignalStreamIconRegularClassic,
    "solid": SignalStreamIconSolidClassic,
    "thin": SignalStreamIconThinClassic,
  },
  "duotone": {
    "default": SignalStreamIconDefaultDuotone,
    "light": SignalStreamIconLightDuotone,
    "regular": SignalStreamIconRegularDuotone,
    "thin": SignalStreamIconThinDuotone,
  },
  "sharp": {
    "light": SignalStreamIconLightSharp,
    "regular": SignalStreamIconRegularSharp,
    "solid": SignalStreamIconSolidSharp,
    "thin": SignalStreamIconThinSharp,
  },
  "sharp-duotone": {
    "light": SignalStreamIconLightSharpDuotone,
    "regular": SignalStreamIconRegularSharpDuotone,
    "solid": SignalStreamIconSolidSharpDuotone,
    "thin": SignalStreamIconThinSharpDuotone,
  },
};

export const SignalStreamIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

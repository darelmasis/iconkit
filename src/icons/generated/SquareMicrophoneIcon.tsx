import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareMicrophoneIconLight as SquareMicrophoneIconLightClassic, SquareMicrophoneIconRegular as SquareMicrophoneIconRegularClassic, SquareMicrophoneIconSolid as SquareMicrophoneIconSolidClassic, SquareMicrophoneIconThin as SquareMicrophoneIconThinClassic } from "../static/classic/s.js";
import { SquareMicrophoneIconDefault as SquareMicrophoneIconDefaultDuotone, SquareMicrophoneIconLight as SquareMicrophoneIconLightDuotone, SquareMicrophoneIconRegular as SquareMicrophoneIconRegularDuotone, SquareMicrophoneIconThin as SquareMicrophoneIconThinDuotone } from "../static/duotone/s.js";
import { SquareMicrophoneIconLight as SquareMicrophoneIconLightSharp, SquareMicrophoneIconRegular as SquareMicrophoneIconRegularSharp, SquareMicrophoneIconSolid as SquareMicrophoneIconSolidSharp, SquareMicrophoneIconThin as SquareMicrophoneIconThinSharp } from "../static/sharp/s.js";
import { SquareMicrophoneIconLight as SquareMicrophoneIconLightSharpDuotone, SquareMicrophoneIconRegular as SquareMicrophoneIconRegularSharpDuotone, SquareMicrophoneIconSolid as SquareMicrophoneIconSolidSharpDuotone, SquareMicrophoneIconThin as SquareMicrophoneIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareMicrophoneIconLightClassic,
    "regular": SquareMicrophoneIconRegularClassic,
    "solid": SquareMicrophoneIconSolidClassic,
    "thin": SquareMicrophoneIconThinClassic,
  },
  "duotone": {
    "default": SquareMicrophoneIconDefaultDuotone,
    "light": SquareMicrophoneIconLightDuotone,
    "regular": SquareMicrophoneIconRegularDuotone,
    "thin": SquareMicrophoneIconThinDuotone,
  },
  "sharp": {
    "light": SquareMicrophoneIconLightSharp,
    "regular": SquareMicrophoneIconRegularSharp,
    "solid": SquareMicrophoneIconSolidSharp,
    "thin": SquareMicrophoneIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareMicrophoneIconLightSharpDuotone,
    "regular": SquareMicrophoneIconRegularSharpDuotone,
    "solid": SquareMicrophoneIconSolidSharpDuotone,
    "thin": SquareMicrophoneIconThinSharpDuotone,
  },
};

export const SquareMicrophoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

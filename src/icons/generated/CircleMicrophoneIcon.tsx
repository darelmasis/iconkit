import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleMicrophoneIconLight as CircleMicrophoneIconLightClassic, CircleMicrophoneIconRegular as CircleMicrophoneIconRegularClassic, CircleMicrophoneIconSolid as CircleMicrophoneIconSolidClassic, CircleMicrophoneIconThin as CircleMicrophoneIconThinClassic } from "../static/classic/c.js";
import { CircleMicrophoneIconDefault as CircleMicrophoneIconDefaultDuotone, CircleMicrophoneIconLight as CircleMicrophoneIconLightDuotone, CircleMicrophoneIconRegular as CircleMicrophoneIconRegularDuotone, CircleMicrophoneIconThin as CircleMicrophoneIconThinDuotone } from "../static/duotone/c.js";
import { CircleMicrophoneIconLight as CircleMicrophoneIconLightSharp, CircleMicrophoneIconRegular as CircleMicrophoneIconRegularSharp, CircleMicrophoneIconSolid as CircleMicrophoneIconSolidSharp, CircleMicrophoneIconThin as CircleMicrophoneIconThinSharp } from "../static/sharp/c.js";
import { CircleMicrophoneIconLight as CircleMicrophoneIconLightSharpDuotone, CircleMicrophoneIconRegular as CircleMicrophoneIconRegularSharpDuotone, CircleMicrophoneIconSolid as CircleMicrophoneIconSolidSharpDuotone, CircleMicrophoneIconThin as CircleMicrophoneIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleMicrophoneIconLightClassic,
    "regular": CircleMicrophoneIconRegularClassic,
    "solid": CircleMicrophoneIconSolidClassic,
    "thin": CircleMicrophoneIconThinClassic,
  },
  "duotone": {
    "default": CircleMicrophoneIconDefaultDuotone,
    "light": CircleMicrophoneIconLightDuotone,
    "regular": CircleMicrophoneIconRegularDuotone,
    "thin": CircleMicrophoneIconThinDuotone,
  },
  "sharp": {
    "light": CircleMicrophoneIconLightSharp,
    "regular": CircleMicrophoneIconRegularSharp,
    "solid": CircleMicrophoneIconSolidSharp,
    "thin": CircleMicrophoneIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleMicrophoneIconLightSharpDuotone,
    "regular": CircleMicrophoneIconRegularSharpDuotone,
    "solid": CircleMicrophoneIconSolidSharpDuotone,
    "thin": CircleMicrophoneIconThinSharpDuotone,
  },
};

export const CircleMicrophoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

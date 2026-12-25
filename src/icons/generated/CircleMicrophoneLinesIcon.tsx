import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleMicrophoneLinesIconLight as CircleMicrophoneLinesIconLightClassic, CircleMicrophoneLinesIconRegular as CircleMicrophoneLinesIconRegularClassic, CircleMicrophoneLinesIconSolid as CircleMicrophoneLinesIconSolidClassic, CircleMicrophoneLinesIconThin as CircleMicrophoneLinesIconThinClassic } from "../static/classic/c.js";
import { CircleMicrophoneLinesIconDefault as CircleMicrophoneLinesIconDefaultDuotone, CircleMicrophoneLinesIconLight as CircleMicrophoneLinesIconLightDuotone, CircleMicrophoneLinesIconRegular as CircleMicrophoneLinesIconRegularDuotone, CircleMicrophoneLinesIconThin as CircleMicrophoneLinesIconThinDuotone } from "../static/duotone/c.js";
import { CircleMicrophoneLinesIconLight as CircleMicrophoneLinesIconLightSharp, CircleMicrophoneLinesIconRegular as CircleMicrophoneLinesIconRegularSharp, CircleMicrophoneLinesIconSolid as CircleMicrophoneLinesIconSolidSharp, CircleMicrophoneLinesIconThin as CircleMicrophoneLinesIconThinSharp } from "../static/sharp/c.js";
import { CircleMicrophoneLinesIconLight as CircleMicrophoneLinesIconLightSharpDuotone, CircleMicrophoneLinesIconRegular as CircleMicrophoneLinesIconRegularSharpDuotone, CircleMicrophoneLinesIconSolid as CircleMicrophoneLinesIconSolidSharpDuotone, CircleMicrophoneLinesIconThin as CircleMicrophoneLinesIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleMicrophoneLinesIconLightClassic,
    "regular": CircleMicrophoneLinesIconRegularClassic,
    "solid": CircleMicrophoneLinesIconSolidClassic,
    "thin": CircleMicrophoneLinesIconThinClassic,
  },
  "duotone": {
    "default": CircleMicrophoneLinesIconDefaultDuotone,
    "light": CircleMicrophoneLinesIconLightDuotone,
    "regular": CircleMicrophoneLinesIconRegularDuotone,
    "thin": CircleMicrophoneLinesIconThinDuotone,
  },
  "sharp": {
    "light": CircleMicrophoneLinesIconLightSharp,
    "regular": CircleMicrophoneLinesIconRegularSharp,
    "solid": CircleMicrophoneLinesIconSolidSharp,
    "thin": CircleMicrophoneLinesIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleMicrophoneLinesIconLightSharpDuotone,
    "regular": CircleMicrophoneLinesIconRegularSharpDuotone,
    "solid": CircleMicrophoneLinesIconSolidSharpDuotone,
    "thin": CircleMicrophoneLinesIconThinSharpDuotone,
  },
};

export const CircleMicrophoneLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

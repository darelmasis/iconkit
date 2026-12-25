import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WaveSineIconLight as WaveSineIconLightClassic, WaveSineIconRegular as WaveSineIconRegularClassic, WaveSineIconSolid as WaveSineIconSolidClassic, WaveSineIconThin as WaveSineIconThinClassic } from "../static/classic/w.js";
import { WaveSineIconLight as WaveSineIconLightDuotone, WaveSineIconRegular as WaveSineIconRegularDuotone, WaveSineIconThin as WaveSineIconThinDuotone } from "../static/duotone/w.js";
import { WaveSineIconLight as WaveSineIconLightSharp, WaveSineIconRegular as WaveSineIconRegularSharp, WaveSineIconSolid as WaveSineIconSolidSharp, WaveSineIconThin as WaveSineIconThinSharp } from "../static/sharp/w.js";
import { WaveSineIconLight as WaveSineIconLightSharpDuotone, WaveSineIconRegular as WaveSineIconRegularSharpDuotone, WaveSineIconThin as WaveSineIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WaveSineIconLightClassic,
    "regular": WaveSineIconRegularClassic,
    "solid": WaveSineIconSolidClassic,
    "thin": WaveSineIconThinClassic,
  },
  "duotone": {
    "light": WaveSineIconLightDuotone,
    "regular": WaveSineIconRegularDuotone,
    "thin": WaveSineIconThinDuotone,
  },
  "sharp": {
    "light": WaveSineIconLightSharp,
    "regular": WaveSineIconRegularSharp,
    "solid": WaveSineIconSolidSharp,
    "thin": WaveSineIconThinSharp,
  },
  "sharp-duotone": {
    "light": WaveSineIconLightSharpDuotone,
    "regular": WaveSineIconRegularSharpDuotone,
    "thin": WaveSineIconThinSharpDuotone,
  },
};

export const WaveSineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

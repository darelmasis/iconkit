import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WaveIconLight as WaveIconLightClassic, WaveIconRegular as WaveIconRegularClassic, WaveIconSolid as WaveIconSolidClassic, WaveIconThin as WaveIconThinClassic } from "../static/classic/w.js";
import { WaveIconDefault as WaveIconDefaultDuotone, WaveIconLight as WaveIconLightDuotone, WaveIconRegular as WaveIconRegularDuotone, WaveIconThin as WaveIconThinDuotone } from "../static/duotone/w.js";
import { WaveIconLight as WaveIconLightSharp, WaveIconRegular as WaveIconRegularSharp, WaveIconSolid as WaveIconSolidSharp, WaveIconThin as WaveIconThinSharp } from "../static/sharp/w.js";
import { WaveIconLight as WaveIconLightSharpDuotone, WaveIconRegular as WaveIconRegularSharpDuotone, WaveIconSolid as WaveIconSolidSharpDuotone, WaveIconThin as WaveIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WaveIconLightClassic,
    "regular": WaveIconRegularClassic,
    "solid": WaveIconSolidClassic,
    "thin": WaveIconThinClassic,
  },
  "duotone": {
    "default": WaveIconDefaultDuotone,
    "light": WaveIconLightDuotone,
    "regular": WaveIconRegularDuotone,
    "thin": WaveIconThinDuotone,
  },
  "sharp": {
    "light": WaveIconLightSharp,
    "regular": WaveIconRegularSharp,
    "solid": WaveIconSolidSharp,
    "thin": WaveIconThinSharp,
  },
  "sharp-duotone": {
    "light": WaveIconLightSharpDuotone,
    "regular": WaveIconRegularSharpDuotone,
    "solid": WaveIconSolidSharpDuotone,
    "thin": WaveIconThinSharpDuotone,
  },
};

export const WaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WavesSineIconLight as WavesSineIconLightClassic, WavesSineIconRegular as WavesSineIconRegularClassic, WavesSineIconSolid as WavesSineIconSolidClassic, WavesSineIconThin as WavesSineIconThinClassic } from "../static/classic/w.js";
import { WavesSineIconDefault as WavesSineIconDefaultDuotone, WavesSineIconLight as WavesSineIconLightDuotone, WavesSineIconRegular as WavesSineIconRegularDuotone, WavesSineIconThin as WavesSineIconThinDuotone } from "../static/duotone/w.js";
import { WavesSineIconLight as WavesSineIconLightSharp, WavesSineIconRegular as WavesSineIconRegularSharp, WavesSineIconSolid as WavesSineIconSolidSharp, WavesSineIconThin as WavesSineIconThinSharp } from "../static/sharp/w.js";
import { WavesSineIconLight as WavesSineIconLightSharpDuotone, WavesSineIconRegular as WavesSineIconRegularSharpDuotone, WavesSineIconSolid as WavesSineIconSolidSharpDuotone, WavesSineIconThin as WavesSineIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WavesSineIconLightClassic,
    "regular": WavesSineIconRegularClassic,
    "solid": WavesSineIconSolidClassic,
    "thin": WavesSineIconThinClassic,
  },
  "duotone": {
    "default": WavesSineIconDefaultDuotone,
    "light": WavesSineIconLightDuotone,
    "regular": WavesSineIconRegularDuotone,
    "thin": WavesSineIconThinDuotone,
  },
  "sharp": {
    "light": WavesSineIconLightSharp,
    "regular": WavesSineIconRegularSharp,
    "solid": WavesSineIconSolidSharp,
    "thin": WavesSineIconThinSharp,
  },
  "sharp-duotone": {
    "light": WavesSineIconLightSharpDuotone,
    "regular": WavesSineIconRegularSharpDuotone,
    "solid": WavesSineIconSolidSharpDuotone,
    "thin": WavesSineIconThinSharpDuotone,
  },
};

export const WavesSineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

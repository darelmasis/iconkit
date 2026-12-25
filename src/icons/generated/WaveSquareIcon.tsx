import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WaveSquareIconLight as WaveSquareIconLightClassic, WaveSquareIconRegular as WaveSquareIconRegularClassic, WaveSquareIconSolid as WaveSquareIconSolidClassic, WaveSquareIconThin as WaveSquareIconThinClassic } from "../static/classic/w.js";
import { WaveSquareIconLight as WaveSquareIconLightDuotone, WaveSquareIconRegular as WaveSquareIconRegularDuotone, WaveSquareIconThin as WaveSquareIconThinDuotone } from "../static/duotone/w.js";
import { WaveSquareIconLight as WaveSquareIconLightSharp, WaveSquareIconRegular as WaveSquareIconRegularSharp, WaveSquareIconSolid as WaveSquareIconSolidSharp, WaveSquareIconThin as WaveSquareIconThinSharp } from "../static/sharp/w.js";
import { WaveSquareIconLight as WaveSquareIconLightSharpDuotone, WaveSquareIconRegular as WaveSquareIconRegularSharpDuotone, WaveSquareIconThin as WaveSquareIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WaveSquareIconLightClassic,
    "regular": WaveSquareIconRegularClassic,
    "solid": WaveSquareIconSolidClassic,
    "thin": WaveSquareIconThinClassic,
  },
  "duotone": {
    "light": WaveSquareIconLightDuotone,
    "regular": WaveSquareIconRegularDuotone,
    "thin": WaveSquareIconThinDuotone,
  },
  "sharp": {
    "light": WaveSquareIconLightSharp,
    "regular": WaveSquareIconRegularSharp,
    "solid": WaveSquareIconSolidSharp,
    "thin": WaveSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": WaveSquareIconLightSharpDuotone,
    "regular": WaveSquareIconRegularSharpDuotone,
    "thin": WaveSquareIconThinSharpDuotone,
  },
};

export const WaveSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

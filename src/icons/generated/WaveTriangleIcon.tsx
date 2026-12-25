import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WaveTriangleIconLight as WaveTriangleIconLightClassic, WaveTriangleIconRegular as WaveTriangleIconRegularClassic, WaveTriangleIconSolid as WaveTriangleIconSolidClassic, WaveTriangleIconThin as WaveTriangleIconThinClassic } from "../static/classic/w.js";
import { WaveTriangleIconLight as WaveTriangleIconLightDuotone, WaveTriangleIconRegular as WaveTriangleIconRegularDuotone, WaveTriangleIconThin as WaveTriangleIconThinDuotone } from "../static/duotone/w.js";
import { WaveTriangleIconLight as WaveTriangleIconLightSharp, WaveTriangleIconRegular as WaveTriangleIconRegularSharp, WaveTriangleIconSolid as WaveTriangleIconSolidSharp, WaveTriangleIconThin as WaveTriangleIconThinSharp } from "../static/sharp/w.js";
import { WaveTriangleIconLight as WaveTriangleIconLightSharpDuotone, WaveTriangleIconRegular as WaveTriangleIconRegularSharpDuotone, WaveTriangleIconThin as WaveTriangleIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WaveTriangleIconLightClassic,
    "regular": WaveTriangleIconRegularClassic,
    "solid": WaveTriangleIconSolidClassic,
    "thin": WaveTriangleIconThinClassic,
  },
  "duotone": {
    "light": WaveTriangleIconLightDuotone,
    "regular": WaveTriangleIconRegularDuotone,
    "thin": WaveTriangleIconThinDuotone,
  },
  "sharp": {
    "light": WaveTriangleIconLightSharp,
    "regular": WaveTriangleIconRegularSharp,
    "solid": WaveTriangleIconSolidSharp,
    "thin": WaveTriangleIconThinSharp,
  },
  "sharp-duotone": {
    "light": WaveTriangleIconLightSharpDuotone,
    "regular": WaveTriangleIconRegularSharpDuotone,
    "thin": WaveTriangleIconThinSharpDuotone,
  },
};

export const WaveTriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleStopIconLight as CircleStopIconLightClassic, CircleStopIconRegular as CircleStopIconRegularClassic, CircleStopIconSolid as CircleStopIconSolidClassic, CircleStopIconThin as CircleStopIconThinClassic } from "../static/classic/c.js";
import { CircleStopIconDefault as CircleStopIconDefaultDuotone, CircleStopIconLight as CircleStopIconLightDuotone, CircleStopIconRegular as CircleStopIconRegularDuotone, CircleStopIconThin as CircleStopIconThinDuotone } from "../static/duotone/c.js";
import { CircleStopIconLight as CircleStopIconLightSharp, CircleStopIconRegular as CircleStopIconRegularSharp, CircleStopIconSolid as CircleStopIconSolidSharp, CircleStopIconThin as CircleStopIconThinSharp } from "../static/sharp/c.js";
import { CircleStopIconLight as CircleStopIconLightSharpDuotone, CircleStopIconRegular as CircleStopIconRegularSharpDuotone, CircleStopIconSolid as CircleStopIconSolidSharpDuotone, CircleStopIconThin as CircleStopIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleStopIconLightClassic,
    "regular": CircleStopIconRegularClassic,
    "solid": CircleStopIconSolidClassic,
    "thin": CircleStopIconThinClassic,
  },
  "duotone": {
    "default": CircleStopIconDefaultDuotone,
    "light": CircleStopIconLightDuotone,
    "regular": CircleStopIconRegularDuotone,
    "thin": CircleStopIconThinDuotone,
  },
  "sharp": {
    "light": CircleStopIconLightSharp,
    "regular": CircleStopIconRegularSharp,
    "solid": CircleStopIconSolidSharp,
    "thin": CircleStopIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleStopIconLightSharpDuotone,
    "regular": CircleStopIconRegularSharpDuotone,
    "solid": CircleStopIconSolidSharpDuotone,
    "thin": CircleStopIconThinSharpDuotone,
  },
};

export const CircleStopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

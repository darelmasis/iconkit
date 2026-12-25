import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WatchFitnessIconLight as WatchFitnessIconLightClassic, WatchFitnessIconRegular as WatchFitnessIconRegularClassic, WatchFitnessIconSolid as WatchFitnessIconSolidClassic, WatchFitnessIconThin as WatchFitnessIconThinClassic } from "../static/classic/w.js";
import { WatchFitnessIconDefault as WatchFitnessIconDefaultDuotone, WatchFitnessIconLight as WatchFitnessIconLightDuotone, WatchFitnessIconRegular as WatchFitnessIconRegularDuotone, WatchFitnessIconThin as WatchFitnessIconThinDuotone } from "../static/duotone/w.js";
import { WatchFitnessIconLight as WatchFitnessIconLightSharp, WatchFitnessIconRegular as WatchFitnessIconRegularSharp, WatchFitnessIconSolid as WatchFitnessIconSolidSharp, WatchFitnessIconThin as WatchFitnessIconThinSharp } from "../static/sharp/w.js";
import { WatchFitnessIconLight as WatchFitnessIconLightSharpDuotone, WatchFitnessIconRegular as WatchFitnessIconRegularSharpDuotone, WatchFitnessIconSolid as WatchFitnessIconSolidSharpDuotone, WatchFitnessIconThin as WatchFitnessIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WatchFitnessIconLightClassic,
    "regular": WatchFitnessIconRegularClassic,
    "solid": WatchFitnessIconSolidClassic,
    "thin": WatchFitnessIconThinClassic,
  },
  "duotone": {
    "default": WatchFitnessIconDefaultDuotone,
    "light": WatchFitnessIconLightDuotone,
    "regular": WatchFitnessIconRegularDuotone,
    "thin": WatchFitnessIconThinDuotone,
  },
  "sharp": {
    "light": WatchFitnessIconLightSharp,
    "regular": WatchFitnessIconRegularSharp,
    "solid": WatchFitnessIconSolidSharp,
    "thin": WatchFitnessIconThinSharp,
  },
  "sharp-duotone": {
    "light": WatchFitnessIconLightSharpDuotone,
    "regular": WatchFitnessIconRegularSharpDuotone,
    "solid": WatchFitnessIconSolidSharpDuotone,
    "thin": WatchFitnessIconThinSharpDuotone,
  },
};

export const WatchFitnessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

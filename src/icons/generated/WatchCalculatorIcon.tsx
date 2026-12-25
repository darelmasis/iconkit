import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WatchCalculatorIconLight as WatchCalculatorIconLightClassic, WatchCalculatorIconRegular as WatchCalculatorIconRegularClassic, WatchCalculatorIconSolid as WatchCalculatorIconSolidClassic, WatchCalculatorIconThin as WatchCalculatorIconThinClassic } from "../static/classic/w.js";
import { WatchCalculatorIconDefault as WatchCalculatorIconDefaultDuotone, WatchCalculatorIconLight as WatchCalculatorIconLightDuotone, WatchCalculatorIconRegular as WatchCalculatorIconRegularDuotone, WatchCalculatorIconThin as WatchCalculatorIconThinDuotone } from "../static/duotone/w.js";
import { WatchCalculatorIconLight as WatchCalculatorIconLightSharp, WatchCalculatorIconRegular as WatchCalculatorIconRegularSharp, WatchCalculatorIconSolid as WatchCalculatorIconSolidSharp, WatchCalculatorIconThin as WatchCalculatorIconThinSharp } from "../static/sharp/w.js";
import { WatchCalculatorIconLight as WatchCalculatorIconLightSharpDuotone, WatchCalculatorIconRegular as WatchCalculatorIconRegularSharpDuotone, WatchCalculatorIconSolid as WatchCalculatorIconSolidSharpDuotone, WatchCalculatorIconThin as WatchCalculatorIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WatchCalculatorIconLightClassic,
    "regular": WatchCalculatorIconRegularClassic,
    "solid": WatchCalculatorIconSolidClassic,
    "thin": WatchCalculatorIconThinClassic,
  },
  "duotone": {
    "default": WatchCalculatorIconDefaultDuotone,
    "light": WatchCalculatorIconLightDuotone,
    "regular": WatchCalculatorIconRegularDuotone,
    "thin": WatchCalculatorIconThinDuotone,
  },
  "sharp": {
    "light": WatchCalculatorIconLightSharp,
    "regular": WatchCalculatorIconRegularSharp,
    "solid": WatchCalculatorIconSolidSharp,
    "thin": WatchCalculatorIconThinSharp,
  },
  "sharp-duotone": {
    "light": WatchCalculatorIconLightSharpDuotone,
    "regular": WatchCalculatorIconRegularSharpDuotone,
    "solid": WatchCalculatorIconSolidSharpDuotone,
    "thin": WatchCalculatorIconThinSharpDuotone,
  },
};

export const WatchCalculatorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

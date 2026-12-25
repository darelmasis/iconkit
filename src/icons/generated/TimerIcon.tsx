import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TimerIconLight as TimerIconLightClassic, TimerIconRegular as TimerIconRegularClassic, TimerIconSolid as TimerIconSolidClassic, TimerIconThin as TimerIconThinClassic } from "../static/classic/t.js";
import { TimerIconDefault as TimerIconDefaultDuotone, TimerIconLight as TimerIconLightDuotone, TimerIconRegular as TimerIconRegularDuotone, TimerIconThin as TimerIconThinDuotone } from "../static/duotone/t.js";
import { TimerIconLight as TimerIconLightSharp, TimerIconRegular as TimerIconRegularSharp, TimerIconSolid as TimerIconSolidSharp, TimerIconThin as TimerIconThinSharp } from "../static/sharp/t.js";
import { TimerIconLight as TimerIconLightSharpDuotone, TimerIconRegular as TimerIconRegularSharpDuotone, TimerIconSolid as TimerIconSolidSharpDuotone, TimerIconThin as TimerIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TimerIconLightClassic,
    "regular": TimerIconRegularClassic,
    "solid": TimerIconSolidClassic,
    "thin": TimerIconThinClassic,
  },
  "duotone": {
    "default": TimerIconDefaultDuotone,
    "light": TimerIconLightDuotone,
    "regular": TimerIconRegularDuotone,
    "thin": TimerIconThinDuotone,
  },
  "sharp": {
    "light": TimerIconLightSharp,
    "regular": TimerIconRegularSharp,
    "solid": TimerIconSolidSharp,
    "thin": TimerIconThinSharp,
  },
  "sharp-duotone": {
    "light": TimerIconLightSharpDuotone,
    "regular": TimerIconRegularSharpDuotone,
    "solid": TimerIconSolidSharpDuotone,
    "thin": TimerIconThinSharpDuotone,
  },
};

export const TimerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

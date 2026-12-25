import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SunHazeIconLight as SunHazeIconLightClassic, SunHazeIconRegular as SunHazeIconRegularClassic, SunHazeIconSolid as SunHazeIconSolidClassic, SunHazeIconThin as SunHazeIconThinClassic } from "../static/classic/s.js";
import { SunHazeIconDefault as SunHazeIconDefaultDuotone, SunHazeIconLight as SunHazeIconLightDuotone, SunHazeIconRegular as SunHazeIconRegularDuotone, SunHazeIconThin as SunHazeIconThinDuotone } from "../static/duotone/s.js";
import { SunHazeIconLight as SunHazeIconLightSharp, SunHazeIconRegular as SunHazeIconRegularSharp, SunHazeIconSolid as SunHazeIconSolidSharp, SunHazeIconThin as SunHazeIconThinSharp } from "../static/sharp/s.js";
import { SunHazeIconLight as SunHazeIconLightSharpDuotone, SunHazeIconRegular as SunHazeIconRegularSharpDuotone, SunHazeIconSolid as SunHazeIconSolidSharpDuotone, SunHazeIconThin as SunHazeIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SunHazeIconLightClassic,
    "regular": SunHazeIconRegularClassic,
    "solid": SunHazeIconSolidClassic,
    "thin": SunHazeIconThinClassic,
  },
  "duotone": {
    "default": SunHazeIconDefaultDuotone,
    "light": SunHazeIconLightDuotone,
    "regular": SunHazeIconRegularDuotone,
    "thin": SunHazeIconThinDuotone,
  },
  "sharp": {
    "light": SunHazeIconLightSharp,
    "regular": SunHazeIconRegularSharp,
    "solid": SunHazeIconSolidSharp,
    "thin": SunHazeIconThinSharp,
  },
  "sharp-duotone": {
    "light": SunHazeIconLightSharpDuotone,
    "regular": SunHazeIconRegularSharpDuotone,
    "solid": SunHazeIconSolidSharpDuotone,
    "thin": SunHazeIconThinSharpDuotone,
  },
};

export const SunHazeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

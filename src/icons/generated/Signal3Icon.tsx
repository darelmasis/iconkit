import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Signal3IconLight as Signal3IconLightClassic, Signal3IconRegular as Signal3IconRegularClassic, Signal3IconSolid as Signal3IconSolidClassic, Signal3IconThin as Signal3IconThinClassic } from "../static/classic/s.js";
import { Signal3IconDefault as Signal3IconDefaultDuotone, Signal3IconLight as Signal3IconLightDuotone, Signal3IconRegular as Signal3IconRegularDuotone, Signal3IconThin as Signal3IconThinDuotone } from "../static/duotone/s.js";
import { Signal3IconLight as Signal3IconLightSharp, Signal3IconRegular as Signal3IconRegularSharp, Signal3IconSolid as Signal3IconSolidSharp, Signal3IconThin as Signal3IconThinSharp } from "../static/sharp/s.js";
import { Signal3IconLight as Signal3IconLightSharpDuotone, Signal3IconRegular as Signal3IconRegularSharpDuotone, Signal3IconSolid as Signal3IconSolidSharpDuotone, Signal3IconThin as Signal3IconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { Signal3IconDuoSemibold as Signal3IconDuoSemiboldUtility, Signal3IconFillSemibold as Signal3IconFillSemiboldUtility, Signal3IconSemibold as Signal3IconSemiboldUtility } from "../static/utility/s.js";
import { Signal3IconSemibold as Signal3IconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Signal3IconLightClassic,
    "regular": Signal3IconRegularClassic,
    "solid": Signal3IconSolidClassic,
    "thin": Signal3IconThinClassic,
  },
  "duotone": {
    "default": Signal3IconDefaultDuotone,
    "light": Signal3IconLightDuotone,
    "regular": Signal3IconRegularDuotone,
    "thin": Signal3IconThinDuotone,
  },
  "sharp": {
    "light": Signal3IconLightSharp,
    "regular": Signal3IconRegularSharp,
    "solid": Signal3IconSolidSharp,
    "thin": Signal3IconThinSharp,
  },
  "sharp-duotone": {
    "light": Signal3IconLightSharpDuotone,
    "regular": Signal3IconRegularSharpDuotone,
    "solid": Signal3IconSolidSharpDuotone,
    "thin": Signal3IconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": Signal3IconDuoSemiboldUtility,
    "fill-semibold": Signal3IconFillSemiboldUtility,
    "semibold": Signal3IconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": Signal3IconSemiboldWhiteboard,
  },
};

export const Signal3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

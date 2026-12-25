import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Signal1IconLight as Signal1IconLightClassic, Signal1IconRegular as Signal1IconRegularClassic, Signal1IconSolid as Signal1IconSolidClassic, Signal1IconThin as Signal1IconThinClassic } from "../static/classic/s.js";
import { Signal1IconDefault as Signal1IconDefaultDuotone, Signal1IconLight as Signal1IconLightDuotone, Signal1IconRegular as Signal1IconRegularDuotone, Signal1IconThin as Signal1IconThinDuotone } from "../static/duotone/s.js";
import { Signal1IconLight as Signal1IconLightSharp, Signal1IconRegular as Signal1IconRegularSharp, Signal1IconSolid as Signal1IconSolidSharp, Signal1IconThin as Signal1IconThinSharp } from "../static/sharp/s.js";
import { Signal1IconLight as Signal1IconLightSharpDuotone, Signal1IconRegular as Signal1IconRegularSharpDuotone, Signal1IconSolid as Signal1IconSolidSharpDuotone, Signal1IconThin as Signal1IconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { Signal1IconDuoSemibold as Signal1IconDuoSemiboldUtility, Signal1IconFillSemibold as Signal1IconFillSemiboldUtility, Signal1IconSemibold as Signal1IconSemiboldUtility } from "../static/utility/s.js";
import { Signal1IconSemibold as Signal1IconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Signal1IconLightClassic,
    "regular": Signal1IconRegularClassic,
    "solid": Signal1IconSolidClassic,
    "thin": Signal1IconThinClassic,
  },
  "duotone": {
    "default": Signal1IconDefaultDuotone,
    "light": Signal1IconLightDuotone,
    "regular": Signal1IconRegularDuotone,
    "thin": Signal1IconThinDuotone,
  },
  "sharp": {
    "light": Signal1IconLightSharp,
    "regular": Signal1IconRegularSharp,
    "solid": Signal1IconSolidSharp,
    "thin": Signal1IconThinSharp,
  },
  "sharp-duotone": {
    "light": Signal1IconLightSharpDuotone,
    "regular": Signal1IconRegularSharpDuotone,
    "solid": Signal1IconSolidSharpDuotone,
    "thin": Signal1IconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": Signal1IconDuoSemiboldUtility,
    "fill-semibold": Signal1IconFillSemiboldUtility,
    "semibold": Signal1IconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": Signal1IconSemiboldWhiteboard,
  },
};

export const Signal1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

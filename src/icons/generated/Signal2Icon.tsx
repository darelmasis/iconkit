import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Signal2IconLight as Signal2IconLightClassic, Signal2IconRegular as Signal2IconRegularClassic, Signal2IconSolid as Signal2IconSolidClassic, Signal2IconThin as Signal2IconThinClassic } from "../static/classic/s.js";
import { Signal2IconDefault as Signal2IconDefaultDuotone, Signal2IconLight as Signal2IconLightDuotone, Signal2IconRegular as Signal2IconRegularDuotone, Signal2IconThin as Signal2IconThinDuotone } from "../static/duotone/s.js";
import { Signal2IconLight as Signal2IconLightSharp, Signal2IconRegular as Signal2IconRegularSharp, Signal2IconSolid as Signal2IconSolidSharp, Signal2IconThin as Signal2IconThinSharp } from "../static/sharp/s.js";
import { Signal2IconLight as Signal2IconLightSharpDuotone, Signal2IconRegular as Signal2IconRegularSharpDuotone, Signal2IconSolid as Signal2IconSolidSharpDuotone, Signal2IconThin as Signal2IconThinSharpDuotone } from "../static/sharp-duotone/s.js";
import { Signal2IconDuoSemibold as Signal2IconDuoSemiboldUtility, Signal2IconFillSemibold as Signal2IconFillSemiboldUtility, Signal2IconSemibold as Signal2IconSemiboldUtility } from "../static/utility/s.js";
import { Signal2IconSemibold as Signal2IconSemiboldWhiteboard } from "../static/whiteboard/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Signal2IconLightClassic,
    "regular": Signal2IconRegularClassic,
    "solid": Signal2IconSolidClassic,
    "thin": Signal2IconThinClassic,
  },
  "duotone": {
    "default": Signal2IconDefaultDuotone,
    "light": Signal2IconLightDuotone,
    "regular": Signal2IconRegularDuotone,
    "thin": Signal2IconThinDuotone,
  },
  "sharp": {
    "light": Signal2IconLightSharp,
    "regular": Signal2IconRegularSharp,
    "solid": Signal2IconSolidSharp,
    "thin": Signal2IconThinSharp,
  },
  "sharp-duotone": {
    "light": Signal2IconLightSharpDuotone,
    "regular": Signal2IconRegularSharpDuotone,
    "solid": Signal2IconSolidSharpDuotone,
    "thin": Signal2IconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": Signal2IconDuoSemiboldUtility,
    "fill-semibold": Signal2IconFillSemiboldUtility,
    "semibold": Signal2IconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": Signal2IconSemiboldWhiteboard,
  },
};

export const Signal2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

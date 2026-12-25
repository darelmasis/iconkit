import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Signal4IconLight as Signal4IconLightClassic, Signal4IconRegular as Signal4IconRegularClassic, Signal4IconSolid as Signal4IconSolidClassic, Signal4IconThin as Signal4IconThinClassic } from "../static/classic/s.js";
import { Signal4IconDefault as Signal4IconDefaultDuotone, Signal4IconLight as Signal4IconLightDuotone, Signal4IconRegular as Signal4IconRegularDuotone, Signal4IconThin as Signal4IconThinDuotone } from "../static/duotone/s.js";
import { Signal4IconLight as Signal4IconLightSharp, Signal4IconRegular as Signal4IconRegularSharp, Signal4IconSolid as Signal4IconSolidSharp, Signal4IconThin as Signal4IconThinSharp } from "../static/sharp/s.js";
import { Signal4IconLight as Signal4IconLightSharpDuotone, Signal4IconRegular as Signal4IconRegularSharpDuotone, Signal4IconSolid as Signal4IconSolidSharpDuotone, Signal4IconThin as Signal4IconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Signal4IconLightClassic,
    "regular": Signal4IconRegularClassic,
    "solid": Signal4IconSolidClassic,
    "thin": Signal4IconThinClassic,
  },
  "duotone": {
    "default": Signal4IconDefaultDuotone,
    "light": Signal4IconLightDuotone,
    "regular": Signal4IconRegularDuotone,
    "thin": Signal4IconThinDuotone,
  },
  "sharp": {
    "light": Signal4IconLightSharp,
    "regular": Signal4IconRegularSharp,
    "solid": Signal4IconSolidSharp,
    "thin": Signal4IconThinSharp,
  },
  "sharp-duotone": {
    "light": Signal4IconLightSharpDuotone,
    "regular": Signal4IconRegularSharpDuotone,
    "solid": Signal4IconSolidSharpDuotone,
    "thin": Signal4IconThinSharpDuotone,
  },
};

export const Signal4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

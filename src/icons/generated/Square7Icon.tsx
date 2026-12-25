import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Square7IconLight as Square7IconLightClassic, Square7IconRegular as Square7IconRegularClassic, Square7IconSolid as Square7IconSolidClassic, Square7IconThin as Square7IconThinClassic } from "../static/classic/s.js";
import { Square7IconDefault as Square7IconDefaultDuotone, Square7IconLight as Square7IconLightDuotone, Square7IconRegular as Square7IconRegularDuotone, Square7IconThin as Square7IconThinDuotone } from "../static/duotone/s.js";
import { Square7IconLight as Square7IconLightSharp, Square7IconRegular as Square7IconRegularSharp, Square7IconSolid as Square7IconSolidSharp, Square7IconThin as Square7IconThinSharp } from "../static/sharp/s.js";
import { Square7IconLight as Square7IconLightSharpDuotone, Square7IconRegular as Square7IconRegularSharpDuotone, Square7IconSolid as Square7IconSolidSharpDuotone, Square7IconThin as Square7IconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Square7IconLightClassic,
    "regular": Square7IconRegularClassic,
    "solid": Square7IconSolidClassic,
    "thin": Square7IconThinClassic,
  },
  "duotone": {
    "default": Square7IconDefaultDuotone,
    "light": Square7IconLightDuotone,
    "regular": Square7IconRegularDuotone,
    "thin": Square7IconThinDuotone,
  },
  "sharp": {
    "light": Square7IconLightSharp,
    "regular": Square7IconRegularSharp,
    "solid": Square7IconSolidSharp,
    "thin": Square7IconThinSharp,
  },
  "sharp-duotone": {
    "light": Square7IconLightSharpDuotone,
    "regular": Square7IconRegularSharpDuotone,
    "solid": Square7IconSolidSharpDuotone,
    "thin": Square7IconThinSharpDuotone,
  },
};

export const Square7Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

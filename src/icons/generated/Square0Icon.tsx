import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Square0IconLight as Square0IconLightClassic, Square0IconRegular as Square0IconRegularClassic, Square0IconSolid as Square0IconSolidClassic, Square0IconThin as Square0IconThinClassic } from "../static/classic/s.js";
import { Square0IconDefault as Square0IconDefaultDuotone, Square0IconLight as Square0IconLightDuotone, Square0IconRegular as Square0IconRegularDuotone, Square0IconThin as Square0IconThinDuotone } from "../static/duotone/s.js";
import { Square0IconLight as Square0IconLightSharp, Square0IconRegular as Square0IconRegularSharp, Square0IconSolid as Square0IconSolidSharp, Square0IconThin as Square0IconThinSharp } from "../static/sharp/s.js";
import { Square0IconLight as Square0IconLightSharpDuotone, Square0IconRegular as Square0IconRegularSharpDuotone, Square0IconSolid as Square0IconSolidSharpDuotone, Square0IconThin as Square0IconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Square0IconLightClassic,
    "regular": Square0IconRegularClassic,
    "solid": Square0IconSolidClassic,
    "thin": Square0IconThinClassic,
  },
  "duotone": {
    "default": Square0IconDefaultDuotone,
    "light": Square0IconLightDuotone,
    "regular": Square0IconRegularDuotone,
    "thin": Square0IconThinDuotone,
  },
  "sharp": {
    "light": Square0IconLightSharp,
    "regular": Square0IconRegularSharp,
    "solid": Square0IconSolidSharp,
    "thin": Square0IconThinSharp,
  },
  "sharp-duotone": {
    "light": Square0IconLightSharpDuotone,
    "regular": Square0IconRegularSharpDuotone,
    "solid": Square0IconSolidSharpDuotone,
    "thin": Square0IconThinSharpDuotone,
  },
};

export const Square0Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

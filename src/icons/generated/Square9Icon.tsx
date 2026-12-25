import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Square9IconLight as Square9IconLightClassic, Square9IconRegular as Square9IconRegularClassic, Square9IconSolid as Square9IconSolidClassic, Square9IconThin as Square9IconThinClassic } from "../static/classic/s.js";
import { Square9IconDefault as Square9IconDefaultDuotone, Square9IconLight as Square9IconLightDuotone, Square9IconRegular as Square9IconRegularDuotone, Square9IconThin as Square9IconThinDuotone } from "../static/duotone/s.js";
import { Square9IconLight as Square9IconLightSharp, Square9IconRegular as Square9IconRegularSharp, Square9IconSolid as Square9IconSolidSharp, Square9IconThin as Square9IconThinSharp } from "../static/sharp/s.js";
import { Square9IconLight as Square9IconLightSharpDuotone, Square9IconRegular as Square9IconRegularSharpDuotone, Square9IconSolid as Square9IconSolidSharpDuotone, Square9IconThin as Square9IconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Square9IconLightClassic,
    "regular": Square9IconRegularClassic,
    "solid": Square9IconSolidClassic,
    "thin": Square9IconThinClassic,
  },
  "duotone": {
    "default": Square9IconDefaultDuotone,
    "light": Square9IconLightDuotone,
    "regular": Square9IconRegularDuotone,
    "thin": Square9IconThinDuotone,
  },
  "sharp": {
    "light": Square9IconLightSharp,
    "regular": Square9IconRegularSharp,
    "solid": Square9IconSolidSharp,
    "thin": Square9IconThinSharp,
  },
  "sharp-duotone": {
    "light": Square9IconLightSharpDuotone,
    "regular": Square9IconRegularSharpDuotone,
    "solid": Square9IconSolidSharpDuotone,
    "thin": Square9IconThinSharpDuotone,
  },
};

export const Square9Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

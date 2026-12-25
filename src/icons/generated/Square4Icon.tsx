import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Square4IconLight as Square4IconLightClassic, Square4IconRegular as Square4IconRegularClassic, Square4IconSolid as Square4IconSolidClassic, Square4IconThin as Square4IconThinClassic } from "../static/classic/s.js";
import { Square4IconDefault as Square4IconDefaultDuotone, Square4IconLight as Square4IconLightDuotone, Square4IconRegular as Square4IconRegularDuotone, Square4IconThin as Square4IconThinDuotone } from "../static/duotone/s.js";
import { Square4IconLight as Square4IconLightSharp, Square4IconRegular as Square4IconRegularSharp, Square4IconSolid as Square4IconSolidSharp, Square4IconThin as Square4IconThinSharp } from "../static/sharp/s.js";
import { Square4IconLight as Square4IconLightSharpDuotone, Square4IconRegular as Square4IconRegularSharpDuotone, Square4IconSolid as Square4IconSolidSharpDuotone, Square4IconThin as Square4IconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Square4IconLightClassic,
    "regular": Square4IconRegularClassic,
    "solid": Square4IconSolidClassic,
    "thin": Square4IconThinClassic,
  },
  "duotone": {
    "default": Square4IconDefaultDuotone,
    "light": Square4IconLightDuotone,
    "regular": Square4IconRegularDuotone,
    "thin": Square4IconThinDuotone,
  },
  "sharp": {
    "light": Square4IconLightSharp,
    "regular": Square4IconRegularSharp,
    "solid": Square4IconSolidSharp,
    "thin": Square4IconThinSharp,
  },
  "sharp-duotone": {
    "light": Square4IconLightSharpDuotone,
    "regular": Square4IconRegularSharpDuotone,
    "solid": Square4IconSolidSharpDuotone,
    "thin": Square4IconThinSharpDuotone,
  },
};

export const Square4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

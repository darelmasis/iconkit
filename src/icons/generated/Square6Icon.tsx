import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Square6IconLight as Square6IconLightClassic, Square6IconRegular as Square6IconRegularClassic, Square6IconSolid as Square6IconSolidClassic, Square6IconThin as Square6IconThinClassic } from "../static/classic/s.js";
import { Square6IconDefault as Square6IconDefaultDuotone, Square6IconLight as Square6IconLightDuotone, Square6IconRegular as Square6IconRegularDuotone, Square6IconThin as Square6IconThinDuotone } from "../static/duotone/s.js";
import { Square6IconLight as Square6IconLightSharp, Square6IconRegular as Square6IconRegularSharp, Square6IconSolid as Square6IconSolidSharp, Square6IconThin as Square6IconThinSharp } from "../static/sharp/s.js";
import { Square6IconLight as Square6IconLightSharpDuotone, Square6IconRegular as Square6IconRegularSharpDuotone, Square6IconSolid as Square6IconSolidSharpDuotone, Square6IconThin as Square6IconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Square6IconLightClassic,
    "regular": Square6IconRegularClassic,
    "solid": Square6IconSolidClassic,
    "thin": Square6IconThinClassic,
  },
  "duotone": {
    "default": Square6IconDefaultDuotone,
    "light": Square6IconLightDuotone,
    "regular": Square6IconRegularDuotone,
    "thin": Square6IconThinDuotone,
  },
  "sharp": {
    "light": Square6IconLightSharp,
    "regular": Square6IconRegularSharp,
    "solid": Square6IconSolidSharp,
    "thin": Square6IconThinSharp,
  },
  "sharp-duotone": {
    "light": Square6IconLightSharpDuotone,
    "regular": Square6IconRegularSharpDuotone,
    "solid": Square6IconSolidSharpDuotone,
    "thin": Square6IconThinSharpDuotone,
  },
};

export const Square6Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

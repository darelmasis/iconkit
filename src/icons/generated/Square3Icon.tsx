import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Square3IconLight as Square3IconLightClassic, Square3IconRegular as Square3IconRegularClassic, Square3IconSolid as Square3IconSolidClassic, Square3IconThin as Square3IconThinClassic } from "../static/classic/s.js";
import { Square3IconDefault as Square3IconDefaultDuotone, Square3IconLight as Square3IconLightDuotone, Square3IconRegular as Square3IconRegularDuotone, Square3IconThin as Square3IconThinDuotone } from "../static/duotone/s.js";
import { Square3IconLight as Square3IconLightSharp, Square3IconRegular as Square3IconRegularSharp, Square3IconSolid as Square3IconSolidSharp, Square3IconThin as Square3IconThinSharp } from "../static/sharp/s.js";
import { Square3IconLight as Square3IconLightSharpDuotone, Square3IconRegular as Square3IconRegularSharpDuotone, Square3IconSolid as Square3IconSolidSharpDuotone, Square3IconThin as Square3IconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Square3IconLightClassic,
    "regular": Square3IconRegularClassic,
    "solid": Square3IconSolidClassic,
    "thin": Square3IconThinClassic,
  },
  "duotone": {
    "default": Square3IconDefaultDuotone,
    "light": Square3IconLightDuotone,
    "regular": Square3IconRegularDuotone,
    "thin": Square3IconThinDuotone,
  },
  "sharp": {
    "light": Square3IconLightSharp,
    "regular": Square3IconRegularSharp,
    "solid": Square3IconSolidSharp,
    "thin": Square3IconThinSharp,
  },
  "sharp-duotone": {
    "light": Square3IconLightSharpDuotone,
    "regular": Square3IconRegularSharpDuotone,
    "solid": Square3IconSolidSharpDuotone,
    "thin": Square3IconThinSharpDuotone,
  },
};

export const Square3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

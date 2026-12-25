import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Square1IconLight as Square1IconLightClassic, Square1IconRegular as Square1IconRegularClassic, Square1IconSolid as Square1IconSolidClassic, Square1IconThin as Square1IconThinClassic } from "../static/classic/s.js";
import { Square1IconDefault as Square1IconDefaultDuotone, Square1IconLight as Square1IconLightDuotone, Square1IconRegular as Square1IconRegularDuotone, Square1IconThin as Square1IconThinDuotone } from "../static/duotone/s.js";
import { Square1IconLight as Square1IconLightSharp, Square1IconRegular as Square1IconRegularSharp, Square1IconSolid as Square1IconSolidSharp, Square1IconThin as Square1IconThinSharp } from "../static/sharp/s.js";
import { Square1IconLight as Square1IconLightSharpDuotone, Square1IconRegular as Square1IconRegularSharpDuotone, Square1IconSolid as Square1IconSolidSharpDuotone, Square1IconThin as Square1IconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Square1IconLightClassic,
    "regular": Square1IconRegularClassic,
    "solid": Square1IconSolidClassic,
    "thin": Square1IconThinClassic,
  },
  "duotone": {
    "default": Square1IconDefaultDuotone,
    "light": Square1IconLightDuotone,
    "regular": Square1IconRegularDuotone,
    "thin": Square1IconThinDuotone,
  },
  "sharp": {
    "light": Square1IconLightSharp,
    "regular": Square1IconRegularSharp,
    "solid": Square1IconSolidSharp,
    "thin": Square1IconThinSharp,
  },
  "sharp-duotone": {
    "light": Square1IconLightSharpDuotone,
    "regular": Square1IconRegularSharpDuotone,
    "solid": Square1IconSolidSharpDuotone,
    "thin": Square1IconThinSharpDuotone,
  },
};

export const Square1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

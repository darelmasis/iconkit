import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Square2IconLight as Square2IconLightClassic, Square2IconRegular as Square2IconRegularClassic, Square2IconSolid as Square2IconSolidClassic, Square2IconThin as Square2IconThinClassic } from "../static/classic/s.js";
import { Square2IconDefault as Square2IconDefaultDuotone, Square2IconLight as Square2IconLightDuotone, Square2IconRegular as Square2IconRegularDuotone, Square2IconThin as Square2IconThinDuotone } from "../static/duotone/s.js";
import { Square2IconLight as Square2IconLightSharp, Square2IconRegular as Square2IconRegularSharp, Square2IconSolid as Square2IconSolidSharp, Square2IconThin as Square2IconThinSharp } from "../static/sharp/s.js";
import { Square2IconLight as Square2IconLightSharpDuotone, Square2IconRegular as Square2IconRegularSharpDuotone, Square2IconSolid as Square2IconSolidSharpDuotone, Square2IconThin as Square2IconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Square2IconLightClassic,
    "regular": Square2IconRegularClassic,
    "solid": Square2IconSolidClassic,
    "thin": Square2IconThinClassic,
  },
  "duotone": {
    "default": Square2IconDefaultDuotone,
    "light": Square2IconLightDuotone,
    "regular": Square2IconRegularDuotone,
    "thin": Square2IconThinDuotone,
  },
  "sharp": {
    "light": Square2IconLightSharp,
    "regular": Square2IconRegularSharp,
    "solid": Square2IconSolidSharp,
    "thin": Square2IconThinSharp,
  },
  "sharp-duotone": {
    "light": Square2IconLightSharpDuotone,
    "regular": Square2IconRegularSharpDuotone,
    "solid": Square2IconSolidSharpDuotone,
    "thin": Square2IconThinSharpDuotone,
  },
};

export const Square2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

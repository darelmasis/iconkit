import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Square5IconLight as Square5IconLightClassic, Square5IconRegular as Square5IconRegularClassic, Square5IconSolid as Square5IconSolidClassic, Square5IconThin as Square5IconThinClassic } from "../static/classic/s.js";
import { Square5IconDefault as Square5IconDefaultDuotone, Square5IconLight as Square5IconLightDuotone, Square5IconRegular as Square5IconRegularDuotone, Square5IconThin as Square5IconThinDuotone } from "../static/duotone/s.js";
import { Square5IconLight as Square5IconLightSharp, Square5IconRegular as Square5IconRegularSharp, Square5IconSolid as Square5IconSolidSharp, Square5IconThin as Square5IconThinSharp } from "../static/sharp/s.js";
import { Square5IconLight as Square5IconLightSharpDuotone, Square5IconRegular as Square5IconRegularSharpDuotone, Square5IconSolid as Square5IconSolidSharpDuotone, Square5IconThin as Square5IconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Square5IconLightClassic,
    "regular": Square5IconRegularClassic,
    "solid": Square5IconSolidClassic,
    "thin": Square5IconThinClassic,
  },
  "duotone": {
    "default": Square5IconDefaultDuotone,
    "light": Square5IconLightDuotone,
    "regular": Square5IconRegularDuotone,
    "thin": Square5IconThinDuotone,
  },
  "sharp": {
    "light": Square5IconLightSharp,
    "regular": Square5IconRegularSharp,
    "solid": Square5IconSolidSharp,
    "thin": Square5IconThinSharp,
  },
  "sharp-duotone": {
    "light": Square5IconLightSharpDuotone,
    "regular": Square5IconRegularSharpDuotone,
    "solid": Square5IconSolidSharpDuotone,
    "thin": Square5IconThinSharpDuotone,
  },
};

export const Square5Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

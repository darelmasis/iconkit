import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Square8IconLight as Square8IconLightClassic, Square8IconRegular as Square8IconRegularClassic, Square8IconSolid as Square8IconSolidClassic, Square8IconThin as Square8IconThinClassic } from "../static/classic/s.js";
import { Square8IconDefault as Square8IconDefaultDuotone, Square8IconLight as Square8IconLightDuotone, Square8IconRegular as Square8IconRegularDuotone, Square8IconThin as Square8IconThinDuotone } from "../static/duotone/s.js";
import { Square8IconLight as Square8IconLightSharp, Square8IconRegular as Square8IconRegularSharp, Square8IconSolid as Square8IconSolidSharp, Square8IconThin as Square8IconThinSharp } from "../static/sharp/s.js";
import { Square8IconLight as Square8IconLightSharpDuotone, Square8IconRegular as Square8IconRegularSharpDuotone, Square8IconSolid as Square8IconSolidSharpDuotone, Square8IconThin as Square8IconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Square8IconLightClassic,
    "regular": Square8IconRegularClassic,
    "solid": Square8IconSolidClassic,
    "thin": Square8IconThinClassic,
  },
  "duotone": {
    "default": Square8IconDefaultDuotone,
    "light": Square8IconLightDuotone,
    "regular": Square8IconRegularDuotone,
    "thin": Square8IconThinDuotone,
  },
  "sharp": {
    "light": Square8IconLightSharp,
    "regular": Square8IconRegularSharp,
    "solid": Square8IconSolidSharp,
    "thin": Square8IconThinSharp,
  },
  "sharp-duotone": {
    "light": Square8IconLightSharpDuotone,
    "regular": Square8IconRegularSharpDuotone,
    "solid": Square8IconSolidSharpDuotone,
    "thin": Square8IconThinSharpDuotone,
  },
};

export const Square8Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

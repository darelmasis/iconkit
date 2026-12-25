import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRotateRight10IconLight as ArrowRotateRight10IconLightClassic, ArrowRotateRight10IconRegular as ArrowRotateRight10IconRegularClassic, ArrowRotateRight10IconSolid as ArrowRotateRight10IconSolidClassic, ArrowRotateRight10IconThin as ArrowRotateRight10IconThinClassic } from "../static/classic/a.js";
import { ArrowRotateRight10IconDefault as ArrowRotateRight10IconDefaultDuotone, ArrowRotateRight10IconLight as ArrowRotateRight10IconLightDuotone, ArrowRotateRight10IconRegular as ArrowRotateRight10IconRegularDuotone, ArrowRotateRight10IconThin as ArrowRotateRight10IconThinDuotone } from "../static/duotone/a.js";
import { ArrowRotateRight10IconLight as ArrowRotateRight10IconLightSharp, ArrowRotateRight10IconRegular as ArrowRotateRight10IconRegularSharp, ArrowRotateRight10IconSolid as ArrowRotateRight10IconSolidSharp, ArrowRotateRight10IconThin as ArrowRotateRight10IconThinSharp } from "../static/sharp/a.js";
import { ArrowRotateRight10IconLight as ArrowRotateRight10IconLightSharpDuotone, ArrowRotateRight10IconRegular as ArrowRotateRight10IconRegularSharpDuotone, ArrowRotateRight10IconSolid as ArrowRotateRight10IconSolidSharpDuotone, ArrowRotateRight10IconThin as ArrowRotateRight10IconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowRotateRight10IconDuoSemibold as ArrowRotateRight10IconDuoSemiboldUtility, ArrowRotateRight10IconFillSemibold as ArrowRotateRight10IconFillSemiboldUtility, ArrowRotateRight10IconSemibold as ArrowRotateRight10IconSemiboldUtility } from "../static/utility/a.js";
import { ArrowRotateRight10IconSemibold as ArrowRotateRight10IconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowRotateRight10IconLightClassic,
    "regular": ArrowRotateRight10IconRegularClassic,
    "solid": ArrowRotateRight10IconSolidClassic,
    "thin": ArrowRotateRight10IconThinClassic,
  },
  "duotone": {
    "default": ArrowRotateRight10IconDefaultDuotone,
    "light": ArrowRotateRight10IconLightDuotone,
    "regular": ArrowRotateRight10IconRegularDuotone,
    "thin": ArrowRotateRight10IconThinDuotone,
  },
  "sharp": {
    "light": ArrowRotateRight10IconLightSharp,
    "regular": ArrowRotateRight10IconRegularSharp,
    "solid": ArrowRotateRight10IconSolidSharp,
    "thin": ArrowRotateRight10IconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRotateRight10IconLightSharpDuotone,
    "regular": ArrowRotateRight10IconRegularSharpDuotone,
    "solid": ArrowRotateRight10IconSolidSharpDuotone,
    "thin": ArrowRotateRight10IconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ArrowRotateRight10IconDuoSemiboldUtility,
    "fill-semibold": ArrowRotateRight10IconFillSemiboldUtility,
    "semibold": ArrowRotateRight10IconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ArrowRotateRight10IconSemiboldWhiteboard,
  },
};

export const ArrowRotateRight10Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

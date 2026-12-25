import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRotateLeft10IconLight as ArrowRotateLeft10IconLightClassic, ArrowRotateLeft10IconRegular as ArrowRotateLeft10IconRegularClassic, ArrowRotateLeft10IconSolid as ArrowRotateLeft10IconSolidClassic, ArrowRotateLeft10IconThin as ArrowRotateLeft10IconThinClassic } from "../static/classic/a.js";
import { ArrowRotateLeft10IconDefault as ArrowRotateLeft10IconDefaultDuotone, ArrowRotateLeft10IconLight as ArrowRotateLeft10IconLightDuotone, ArrowRotateLeft10IconRegular as ArrowRotateLeft10IconRegularDuotone, ArrowRotateLeft10IconThin as ArrowRotateLeft10IconThinDuotone } from "../static/duotone/a.js";
import { ArrowRotateLeft10IconLight as ArrowRotateLeft10IconLightSharp, ArrowRotateLeft10IconRegular as ArrowRotateLeft10IconRegularSharp, ArrowRotateLeft10IconSolid as ArrowRotateLeft10IconSolidSharp, ArrowRotateLeft10IconThin as ArrowRotateLeft10IconThinSharp } from "../static/sharp/a.js";
import { ArrowRotateLeft10IconLight as ArrowRotateLeft10IconLightSharpDuotone, ArrowRotateLeft10IconRegular as ArrowRotateLeft10IconRegularSharpDuotone, ArrowRotateLeft10IconSolid as ArrowRotateLeft10IconSolidSharpDuotone, ArrowRotateLeft10IconThin as ArrowRotateLeft10IconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowRotateLeft10IconDuoSemibold as ArrowRotateLeft10IconDuoSemiboldUtility, ArrowRotateLeft10IconFillSemibold as ArrowRotateLeft10IconFillSemiboldUtility, ArrowRotateLeft10IconSemibold as ArrowRotateLeft10IconSemiboldUtility } from "../static/utility/a.js";
import { ArrowRotateLeft10IconSemibold as ArrowRotateLeft10IconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowRotateLeft10IconLightClassic,
    "regular": ArrowRotateLeft10IconRegularClassic,
    "solid": ArrowRotateLeft10IconSolidClassic,
    "thin": ArrowRotateLeft10IconThinClassic,
  },
  "duotone": {
    "default": ArrowRotateLeft10IconDefaultDuotone,
    "light": ArrowRotateLeft10IconLightDuotone,
    "regular": ArrowRotateLeft10IconRegularDuotone,
    "thin": ArrowRotateLeft10IconThinDuotone,
  },
  "sharp": {
    "light": ArrowRotateLeft10IconLightSharp,
    "regular": ArrowRotateLeft10IconRegularSharp,
    "solid": ArrowRotateLeft10IconSolidSharp,
    "thin": ArrowRotateLeft10IconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRotateLeft10IconLightSharpDuotone,
    "regular": ArrowRotateLeft10IconRegularSharpDuotone,
    "solid": ArrowRotateLeft10IconSolidSharpDuotone,
    "thin": ArrowRotateLeft10IconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ArrowRotateLeft10IconDuoSemiboldUtility,
    "fill-semibold": ArrowRotateLeft10IconFillSemiboldUtility,
    "semibold": ArrowRotateLeft10IconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ArrowRotateLeft10IconSemiboldWhiteboard,
  },
};

export const ArrowRotateLeft10Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

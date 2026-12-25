import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRightToLineIconLight as ArrowRightToLineIconLightClassic, ArrowRightToLineIconRegular as ArrowRightToLineIconRegularClassic, ArrowRightToLineIconSolid as ArrowRightToLineIconSolidClassic, ArrowRightToLineIconThin as ArrowRightToLineIconThinClassic } from "../static/classic/a.js";
import { ArrowRightToLineIconDefault as ArrowRightToLineIconDefaultDuotone, ArrowRightToLineIconLight as ArrowRightToLineIconLightDuotone, ArrowRightToLineIconRegular as ArrowRightToLineIconRegularDuotone, ArrowRightToLineIconThin as ArrowRightToLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowRightToLineIconLight as ArrowRightToLineIconLightSharp, ArrowRightToLineIconRegular as ArrowRightToLineIconRegularSharp, ArrowRightToLineIconSolid as ArrowRightToLineIconSolidSharp, ArrowRightToLineIconThin as ArrowRightToLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowRightToLineIconLight as ArrowRightToLineIconLightSharpDuotone, ArrowRightToLineIconRegular as ArrowRightToLineIconRegularSharpDuotone, ArrowRightToLineIconSolid as ArrowRightToLineIconSolidSharpDuotone, ArrowRightToLineIconThin as ArrowRightToLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowRightToLineIconDuoSemibold as ArrowRightToLineIconDuoSemiboldUtility, ArrowRightToLineIconFillSemibold as ArrowRightToLineIconFillSemiboldUtility, ArrowRightToLineIconSemibold as ArrowRightToLineIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowRightToLineIconSemibold as ArrowRightToLineIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowRightToLineIconLightClassic,
    "regular": ArrowRightToLineIconRegularClassic,
    "solid": ArrowRightToLineIconSolidClassic,
    "thin": ArrowRightToLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowRightToLineIconDefaultDuotone,
    "light": ArrowRightToLineIconLightDuotone,
    "regular": ArrowRightToLineIconRegularDuotone,
    "thin": ArrowRightToLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowRightToLineIconLightSharp,
    "regular": ArrowRightToLineIconRegularSharp,
    "solid": ArrowRightToLineIconSolidSharp,
    "thin": ArrowRightToLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRightToLineIconLightSharpDuotone,
    "regular": ArrowRightToLineIconRegularSharpDuotone,
    "solid": ArrowRightToLineIconSolidSharpDuotone,
    "thin": ArrowRightToLineIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ArrowRightToLineIconDuoSemiboldUtility,
    "fill-semibold": ArrowRightToLineIconFillSemiboldUtility,
    "semibold": ArrowRightToLineIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ArrowRightToLineIconSemiboldWhiteboard,
  },
};

export const ArrowRightToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

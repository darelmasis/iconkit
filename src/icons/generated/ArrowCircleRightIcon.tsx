import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowCircleRightIconLight as ArrowCircleRightIconLightClassic, ArrowCircleRightIconRegular as ArrowCircleRightIconRegularClassic, ArrowCircleRightIconSolid as ArrowCircleRightIconSolidClassic, ArrowCircleRightIconThin as ArrowCircleRightIconThinClassic } from "../static/classic/a.js";
import { ArrowCircleRightIconDefault as ArrowCircleRightIconDefaultDuotone, ArrowCircleRightIconLight as ArrowCircleRightIconLightDuotone, ArrowCircleRightIconRegular as ArrowCircleRightIconRegularDuotone, ArrowCircleRightIconThin as ArrowCircleRightIconThinDuotone } from "../static/duotone/a.js";
import { ArrowCircleRightIconLight as ArrowCircleRightIconLightSharp, ArrowCircleRightIconRegular as ArrowCircleRightIconRegularSharp, ArrowCircleRightIconSolid as ArrowCircleRightIconSolidSharp, ArrowCircleRightIconThin as ArrowCircleRightIconThinSharp } from "../static/sharp/a.js";
import { ArrowCircleRightIconLight as ArrowCircleRightIconLightSharpDuotone, ArrowCircleRightIconRegular as ArrowCircleRightIconRegularSharpDuotone, ArrowCircleRightIconSolid as ArrowCircleRightIconSolidSharpDuotone, ArrowCircleRightIconThin as ArrowCircleRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowCircleRightIconDuoSemibold as ArrowCircleRightIconDuoSemiboldUtility, ArrowCircleRightIconFillSemibold as ArrowCircleRightIconFillSemiboldUtility, ArrowCircleRightIconSemibold as ArrowCircleRightIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowCircleRightIconSemibold as ArrowCircleRightIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowCircleRightIconLightClassic,
    "regular": ArrowCircleRightIconRegularClassic,
    "solid": ArrowCircleRightIconSolidClassic,
    "thin": ArrowCircleRightIconThinClassic,
  },
  "duotone": {
    "default": ArrowCircleRightIconDefaultDuotone,
    "light": ArrowCircleRightIconLightDuotone,
    "regular": ArrowCircleRightIconRegularDuotone,
    "thin": ArrowCircleRightIconThinDuotone,
  },
  "sharp": {
    "light": ArrowCircleRightIconLightSharp,
    "regular": ArrowCircleRightIconRegularSharp,
    "solid": ArrowCircleRightIconSolidSharp,
    "thin": ArrowCircleRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowCircleRightIconLightSharpDuotone,
    "regular": ArrowCircleRightIconRegularSharpDuotone,
    "solid": ArrowCircleRightIconSolidSharpDuotone,
    "thin": ArrowCircleRightIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ArrowCircleRightIconDuoSemiboldUtility,
    "fill-semibold": ArrowCircleRightIconFillSemiboldUtility,
    "semibold": ArrowCircleRightIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ArrowCircleRightIconSemiboldWhiteboard,
  },
};

export const ArrowCircleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

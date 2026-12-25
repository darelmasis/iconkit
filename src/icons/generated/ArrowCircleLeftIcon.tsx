import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowCircleLeftIconLight as ArrowCircleLeftIconLightClassic, ArrowCircleLeftIconRegular as ArrowCircleLeftIconRegularClassic, ArrowCircleLeftIconSolid as ArrowCircleLeftIconSolidClassic, ArrowCircleLeftIconThin as ArrowCircleLeftIconThinClassic } from "../static/classic/a.js";
import { ArrowCircleLeftIconDefault as ArrowCircleLeftIconDefaultDuotone, ArrowCircleLeftIconLight as ArrowCircleLeftIconLightDuotone, ArrowCircleLeftIconRegular as ArrowCircleLeftIconRegularDuotone, ArrowCircleLeftIconThin as ArrowCircleLeftIconThinDuotone } from "../static/duotone/a.js";
import { ArrowCircleLeftIconLight as ArrowCircleLeftIconLightSharp, ArrowCircleLeftIconRegular as ArrowCircleLeftIconRegularSharp, ArrowCircleLeftIconSolid as ArrowCircleLeftIconSolidSharp, ArrowCircleLeftIconThin as ArrowCircleLeftIconThinSharp } from "../static/sharp/a.js";
import { ArrowCircleLeftIconLight as ArrowCircleLeftIconLightSharpDuotone, ArrowCircleLeftIconRegular as ArrowCircleLeftIconRegularSharpDuotone, ArrowCircleLeftIconSolid as ArrowCircleLeftIconSolidSharpDuotone, ArrowCircleLeftIconThin as ArrowCircleLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowCircleLeftIconDuoSemibold as ArrowCircleLeftIconDuoSemiboldUtility, ArrowCircleLeftIconFillSemibold as ArrowCircleLeftIconFillSemiboldUtility, ArrowCircleLeftIconSemibold as ArrowCircleLeftIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowCircleLeftIconSemibold as ArrowCircleLeftIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowCircleLeftIconLightClassic,
    "regular": ArrowCircleLeftIconRegularClassic,
    "solid": ArrowCircleLeftIconSolidClassic,
    "thin": ArrowCircleLeftIconThinClassic,
  },
  "duotone": {
    "default": ArrowCircleLeftIconDefaultDuotone,
    "light": ArrowCircleLeftIconLightDuotone,
    "regular": ArrowCircleLeftIconRegularDuotone,
    "thin": ArrowCircleLeftIconThinDuotone,
  },
  "sharp": {
    "light": ArrowCircleLeftIconLightSharp,
    "regular": ArrowCircleLeftIconRegularSharp,
    "solid": ArrowCircleLeftIconSolidSharp,
    "thin": ArrowCircleLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowCircleLeftIconLightSharpDuotone,
    "regular": ArrowCircleLeftIconRegularSharpDuotone,
    "solid": ArrowCircleLeftIconSolidSharpDuotone,
    "thin": ArrowCircleLeftIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ArrowCircleLeftIconDuoSemiboldUtility,
    "fill-semibold": ArrowCircleLeftIconFillSemiboldUtility,
    "semibold": ArrowCircleLeftIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ArrowCircleLeftIconSemiboldWhiteboard,
  },
};

export const ArrowCircleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

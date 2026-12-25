import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowCircleDownIconLight as ArrowCircleDownIconLightClassic, ArrowCircleDownIconRegular as ArrowCircleDownIconRegularClassic, ArrowCircleDownIconSolid as ArrowCircleDownIconSolidClassic, ArrowCircleDownIconThin as ArrowCircleDownIconThinClassic } from "../static/classic/a.js";
import { ArrowCircleDownIconDefault as ArrowCircleDownIconDefaultDuotone, ArrowCircleDownIconLight as ArrowCircleDownIconLightDuotone, ArrowCircleDownIconRegular as ArrowCircleDownIconRegularDuotone, ArrowCircleDownIconThin as ArrowCircleDownIconThinDuotone } from "../static/duotone/a.js";
import { ArrowCircleDownIconLight as ArrowCircleDownIconLightSharp, ArrowCircleDownIconRegular as ArrowCircleDownIconRegularSharp, ArrowCircleDownIconSolid as ArrowCircleDownIconSolidSharp, ArrowCircleDownIconThin as ArrowCircleDownIconThinSharp } from "../static/sharp/a.js";
import { ArrowCircleDownIconLight as ArrowCircleDownIconLightSharpDuotone, ArrowCircleDownIconRegular as ArrowCircleDownIconRegularSharpDuotone, ArrowCircleDownIconSolid as ArrowCircleDownIconSolidSharpDuotone, ArrowCircleDownIconThin as ArrowCircleDownIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowCircleDownIconDuoSemibold as ArrowCircleDownIconDuoSemiboldUtility, ArrowCircleDownIconFillSemibold as ArrowCircleDownIconFillSemiboldUtility, ArrowCircleDownIconSemibold as ArrowCircleDownIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowCircleDownIconSemibold as ArrowCircleDownIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowCircleDownIconLightClassic,
    "regular": ArrowCircleDownIconRegularClassic,
    "solid": ArrowCircleDownIconSolidClassic,
    "thin": ArrowCircleDownIconThinClassic,
  },
  "duotone": {
    "default": ArrowCircleDownIconDefaultDuotone,
    "light": ArrowCircleDownIconLightDuotone,
    "regular": ArrowCircleDownIconRegularDuotone,
    "thin": ArrowCircleDownIconThinDuotone,
  },
  "sharp": {
    "light": ArrowCircleDownIconLightSharp,
    "regular": ArrowCircleDownIconRegularSharp,
    "solid": ArrowCircleDownIconSolidSharp,
    "thin": ArrowCircleDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowCircleDownIconLightSharpDuotone,
    "regular": ArrowCircleDownIconRegularSharpDuotone,
    "solid": ArrowCircleDownIconSolidSharpDuotone,
    "thin": ArrowCircleDownIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ArrowCircleDownIconDuoSemiboldUtility,
    "fill-semibold": ArrowCircleDownIconFillSemiboldUtility,
    "semibold": ArrowCircleDownIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ArrowCircleDownIconSemiboldWhiteboard,
  },
};

export const ArrowCircleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

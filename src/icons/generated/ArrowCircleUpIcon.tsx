import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowCircleUpIconLight as ArrowCircleUpIconLightClassic, ArrowCircleUpIconRegular as ArrowCircleUpIconRegularClassic, ArrowCircleUpIconSolid as ArrowCircleUpIconSolidClassic, ArrowCircleUpIconThin as ArrowCircleUpIconThinClassic } from "../static/classic/a.js";
import { ArrowCircleUpIconDefault as ArrowCircleUpIconDefaultDuotone, ArrowCircleUpIconLight as ArrowCircleUpIconLightDuotone, ArrowCircleUpIconRegular as ArrowCircleUpIconRegularDuotone, ArrowCircleUpIconThin as ArrowCircleUpIconThinDuotone } from "../static/duotone/a.js";
import { ArrowCircleUpIconLight as ArrowCircleUpIconLightSharp, ArrowCircleUpIconRegular as ArrowCircleUpIconRegularSharp, ArrowCircleUpIconSolid as ArrowCircleUpIconSolidSharp, ArrowCircleUpIconThin as ArrowCircleUpIconThinSharp } from "../static/sharp/a.js";
import { ArrowCircleUpIconLight as ArrowCircleUpIconLightSharpDuotone, ArrowCircleUpIconRegular as ArrowCircleUpIconRegularSharpDuotone, ArrowCircleUpIconSolid as ArrowCircleUpIconSolidSharpDuotone, ArrowCircleUpIconThin as ArrowCircleUpIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowCircleUpIconDuoSemibold as ArrowCircleUpIconDuoSemiboldUtility, ArrowCircleUpIconFillSemibold as ArrowCircleUpIconFillSemiboldUtility, ArrowCircleUpIconSemibold as ArrowCircleUpIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowCircleUpIconSemibold as ArrowCircleUpIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowCircleUpIconLightClassic,
    "regular": ArrowCircleUpIconRegularClassic,
    "solid": ArrowCircleUpIconSolidClassic,
    "thin": ArrowCircleUpIconThinClassic,
  },
  "duotone": {
    "default": ArrowCircleUpIconDefaultDuotone,
    "light": ArrowCircleUpIconLightDuotone,
    "regular": ArrowCircleUpIconRegularDuotone,
    "thin": ArrowCircleUpIconThinDuotone,
  },
  "sharp": {
    "light": ArrowCircleUpIconLightSharp,
    "regular": ArrowCircleUpIconRegularSharp,
    "solid": ArrowCircleUpIconSolidSharp,
    "thin": ArrowCircleUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowCircleUpIconLightSharpDuotone,
    "regular": ArrowCircleUpIconRegularSharpDuotone,
    "solid": ArrowCircleUpIconSolidSharpDuotone,
    "thin": ArrowCircleUpIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ArrowCircleUpIconDuoSemiboldUtility,
    "fill-semibold": ArrowCircleUpIconFillSemiboldUtility,
    "semibold": ArrowCircleUpIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ArrowCircleUpIconSemiboldWhiteboard,
  },
};

export const ArrowCircleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

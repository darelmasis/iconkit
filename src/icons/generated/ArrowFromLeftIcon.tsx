import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowFromLeftIconLight as ArrowFromLeftIconLightClassic, ArrowFromLeftIconRegular as ArrowFromLeftIconRegularClassic, ArrowFromLeftIconSolid as ArrowFromLeftIconSolidClassic, ArrowFromLeftIconThin as ArrowFromLeftIconThinClassic } from "../static/classic/a.js";
import { ArrowFromLeftIconDefault as ArrowFromLeftIconDefaultDuotone, ArrowFromLeftIconLight as ArrowFromLeftIconLightDuotone, ArrowFromLeftIconRegular as ArrowFromLeftIconRegularDuotone, ArrowFromLeftIconThin as ArrowFromLeftIconThinDuotone } from "../static/duotone/a.js";
import { ArrowFromLeftIconLight as ArrowFromLeftIconLightSharp, ArrowFromLeftIconRegular as ArrowFromLeftIconRegularSharp, ArrowFromLeftIconSolid as ArrowFromLeftIconSolidSharp, ArrowFromLeftIconThin as ArrowFromLeftIconThinSharp } from "../static/sharp/a.js";
import { ArrowFromLeftIconLight as ArrowFromLeftIconLightSharpDuotone, ArrowFromLeftIconRegular as ArrowFromLeftIconRegularSharpDuotone, ArrowFromLeftIconSolid as ArrowFromLeftIconSolidSharpDuotone, ArrowFromLeftIconThin as ArrowFromLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowFromLeftIconDuoSemibold as ArrowFromLeftIconDuoSemiboldUtility, ArrowFromLeftIconFillSemibold as ArrowFromLeftIconFillSemiboldUtility, ArrowFromLeftIconSemibold as ArrowFromLeftIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowFromLeftIconSemibold as ArrowFromLeftIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowFromLeftIconLightClassic,
    "regular": ArrowFromLeftIconRegularClassic,
    "solid": ArrowFromLeftIconSolidClassic,
    "thin": ArrowFromLeftIconThinClassic,
  },
  "duotone": {
    "default": ArrowFromLeftIconDefaultDuotone,
    "light": ArrowFromLeftIconLightDuotone,
    "regular": ArrowFromLeftIconRegularDuotone,
    "thin": ArrowFromLeftIconThinDuotone,
  },
  "sharp": {
    "light": ArrowFromLeftIconLightSharp,
    "regular": ArrowFromLeftIconRegularSharp,
    "solid": ArrowFromLeftIconSolidSharp,
    "thin": ArrowFromLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowFromLeftIconLightSharpDuotone,
    "regular": ArrowFromLeftIconRegularSharpDuotone,
    "solid": ArrowFromLeftIconSolidSharpDuotone,
    "thin": ArrowFromLeftIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ArrowFromLeftIconDuoSemiboldUtility,
    "fill-semibold": ArrowFromLeftIconFillSemiboldUtility,
    "semibold": ArrowFromLeftIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ArrowFromLeftIconSemiboldWhiteboard,
  },
};

export const ArrowFromLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

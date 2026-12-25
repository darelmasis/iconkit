import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowPointerIconLight as ArrowPointerIconLightClassic, ArrowPointerIconRegular as ArrowPointerIconRegularClassic, ArrowPointerIconSolid as ArrowPointerIconSolidClassic, ArrowPointerIconThin as ArrowPointerIconThinClassic } from "../static/classic/a.js";
import { ArrowPointerIconDefault as ArrowPointerIconDefaultDuotone, ArrowPointerIconLight as ArrowPointerIconLightDuotone, ArrowPointerIconRegular as ArrowPointerIconRegularDuotone, ArrowPointerIconThin as ArrowPointerIconThinDuotone } from "../static/duotone/a.js";
import { ArrowPointerIconLight as ArrowPointerIconLightSharp, ArrowPointerIconRegular as ArrowPointerIconRegularSharp, ArrowPointerIconSolid as ArrowPointerIconSolidSharp, ArrowPointerIconThin as ArrowPointerIconThinSharp } from "../static/sharp/a.js";
import { ArrowPointerIconLight as ArrowPointerIconLightSharpDuotone, ArrowPointerIconRegular as ArrowPointerIconRegularSharpDuotone, ArrowPointerIconSolid as ArrowPointerIconSolidSharpDuotone, ArrowPointerIconThin as ArrowPointerIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowPointerIconDuoSemibold as ArrowPointerIconDuoSemiboldUtility, ArrowPointerIconFillSemibold as ArrowPointerIconFillSemiboldUtility, ArrowPointerIconSemibold as ArrowPointerIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowPointerIconSemibold as ArrowPointerIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowPointerIconLightClassic,
    "regular": ArrowPointerIconRegularClassic,
    "solid": ArrowPointerIconSolidClassic,
    "thin": ArrowPointerIconThinClassic,
  },
  "duotone": {
    "default": ArrowPointerIconDefaultDuotone,
    "light": ArrowPointerIconLightDuotone,
    "regular": ArrowPointerIconRegularDuotone,
    "thin": ArrowPointerIconThinDuotone,
  },
  "sharp": {
    "light": ArrowPointerIconLightSharp,
    "regular": ArrowPointerIconRegularSharp,
    "solid": ArrowPointerIconSolidSharp,
    "thin": ArrowPointerIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowPointerIconLightSharpDuotone,
    "regular": ArrowPointerIconRegularSharpDuotone,
    "solid": ArrowPointerIconSolidSharpDuotone,
    "thin": ArrowPointerIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ArrowPointerIconDuoSemiboldUtility,
    "fill-semibold": ArrowPointerIconFillSemiboldUtility,
    "semibold": ArrowPointerIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ArrowPointerIconSemiboldWhiteboard,
  },
};

export const ArrowPointerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

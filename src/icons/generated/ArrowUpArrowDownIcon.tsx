import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpArrowDownIconLight as ArrowUpArrowDownIconLightClassic, ArrowUpArrowDownIconRegular as ArrowUpArrowDownIconRegularClassic, ArrowUpArrowDownIconSolid as ArrowUpArrowDownIconSolidClassic, ArrowUpArrowDownIconThin as ArrowUpArrowDownIconThinClassic } from "../static/classic/a.js";
import { ArrowUpArrowDownIconDefault as ArrowUpArrowDownIconDefaultDuotone, ArrowUpArrowDownIconLight as ArrowUpArrowDownIconLightDuotone, ArrowUpArrowDownIconRegular as ArrowUpArrowDownIconRegularDuotone, ArrowUpArrowDownIconThin as ArrowUpArrowDownIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpArrowDownIconLight as ArrowUpArrowDownIconLightSharp, ArrowUpArrowDownIconRegular as ArrowUpArrowDownIconRegularSharp, ArrowUpArrowDownIconSolid as ArrowUpArrowDownIconSolidSharp, ArrowUpArrowDownIconThin as ArrowUpArrowDownIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpArrowDownIconLight as ArrowUpArrowDownIconLightSharpDuotone, ArrowUpArrowDownIconRegular as ArrowUpArrowDownIconRegularSharpDuotone, ArrowUpArrowDownIconSolid as ArrowUpArrowDownIconSolidSharpDuotone, ArrowUpArrowDownIconThin as ArrowUpArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/a.js";
import { ArrowUpArrowDownIconDuoSemibold as ArrowUpArrowDownIconDuoSemiboldUtility, ArrowUpArrowDownIconFillSemibold as ArrowUpArrowDownIconFillSemiboldUtility, ArrowUpArrowDownIconSemibold as ArrowUpArrowDownIconSemiboldUtility } from "../static/utility/a.js";
import { ArrowUpArrowDownIconSemibold as ArrowUpArrowDownIconSemiboldWhiteboard } from "../static/whiteboard/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpArrowDownIconLightClassic,
    "regular": ArrowUpArrowDownIconRegularClassic,
    "solid": ArrowUpArrowDownIconSolidClassic,
    "thin": ArrowUpArrowDownIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpArrowDownIconDefaultDuotone,
    "light": ArrowUpArrowDownIconLightDuotone,
    "regular": ArrowUpArrowDownIconRegularDuotone,
    "thin": ArrowUpArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpArrowDownIconLightSharp,
    "regular": ArrowUpArrowDownIconRegularSharp,
    "solid": ArrowUpArrowDownIconSolidSharp,
    "thin": ArrowUpArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpArrowDownIconLightSharpDuotone,
    "regular": ArrowUpArrowDownIconRegularSharpDuotone,
    "solid": ArrowUpArrowDownIconSolidSharpDuotone,
    "thin": ArrowUpArrowDownIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ArrowUpArrowDownIconDuoSemiboldUtility,
    "fill-semibold": ArrowUpArrowDownIconFillSemiboldUtility,
    "semibold": ArrowUpArrowDownIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ArrowUpArrowDownIconSemiboldWhiteboard,
  },
};

export const ArrowUpArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

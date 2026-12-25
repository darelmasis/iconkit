import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowTrendDownIconLight as ArrowTrendDownIconLightClassic, ArrowTrendDownIconRegular as ArrowTrendDownIconRegularClassic, ArrowTrendDownIconSolid as ArrowTrendDownIconSolidClassic, ArrowTrendDownIconThin as ArrowTrendDownIconThinClassic } from "../static/classic/a.js";
import { ArrowTrendDownIconDefault as ArrowTrendDownIconDefaultDuotone, ArrowTrendDownIconLight as ArrowTrendDownIconLightDuotone, ArrowTrendDownIconRegular as ArrowTrendDownIconRegularDuotone, ArrowTrendDownIconThin as ArrowTrendDownIconThinDuotone } from "../static/duotone/a.js";
import { ArrowTrendDownIconLight as ArrowTrendDownIconLightSharp, ArrowTrendDownIconRegular as ArrowTrendDownIconRegularSharp, ArrowTrendDownIconSolid as ArrowTrendDownIconSolidSharp, ArrowTrendDownIconThin as ArrowTrendDownIconThinSharp } from "../static/sharp/a.js";
import { ArrowTrendDownIconLight as ArrowTrendDownIconLightSharpDuotone, ArrowTrendDownIconRegular as ArrowTrendDownIconRegularSharpDuotone, ArrowTrendDownIconSolid as ArrowTrendDownIconSolidSharpDuotone, ArrowTrendDownIconThin as ArrowTrendDownIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowTrendDownIconLightClassic,
    "regular": ArrowTrendDownIconRegularClassic,
    "solid": ArrowTrendDownIconSolidClassic,
    "thin": ArrowTrendDownIconThinClassic,
  },
  "duotone": {
    "default": ArrowTrendDownIconDefaultDuotone,
    "light": ArrowTrendDownIconLightDuotone,
    "regular": ArrowTrendDownIconRegularDuotone,
    "thin": ArrowTrendDownIconThinDuotone,
  },
  "sharp": {
    "light": ArrowTrendDownIconLightSharp,
    "regular": ArrowTrendDownIconRegularSharp,
    "solid": ArrowTrendDownIconSolidSharp,
    "thin": ArrowTrendDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowTrendDownIconLightSharpDuotone,
    "regular": ArrowTrendDownIconRegularSharpDuotone,
    "solid": ArrowTrendDownIconSolidSharpDuotone,
    "thin": ArrowTrendDownIconThinSharpDuotone,
  },
};

export const ArrowTrendDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

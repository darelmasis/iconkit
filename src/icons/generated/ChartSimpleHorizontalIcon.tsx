import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartSimpleHorizontalIconLight as ChartSimpleHorizontalIconLightClassic, ChartSimpleHorizontalIconRegular as ChartSimpleHorizontalIconRegularClassic, ChartSimpleHorizontalIconSolid as ChartSimpleHorizontalIconSolidClassic, ChartSimpleHorizontalIconThin as ChartSimpleHorizontalIconThinClassic } from "../static/classic/c.js";
import { ChartSimpleHorizontalIconDefault as ChartSimpleHorizontalIconDefaultDuotone, ChartSimpleHorizontalIconLight as ChartSimpleHorizontalIconLightDuotone, ChartSimpleHorizontalIconRegular as ChartSimpleHorizontalIconRegularDuotone, ChartSimpleHorizontalIconThin as ChartSimpleHorizontalIconThinDuotone } from "../static/duotone/c.js";
import { ChartSimpleHorizontalIconLight as ChartSimpleHorizontalIconLightSharp, ChartSimpleHorizontalIconRegular as ChartSimpleHorizontalIconRegularSharp, ChartSimpleHorizontalIconSolid as ChartSimpleHorizontalIconSolidSharp, ChartSimpleHorizontalIconThin as ChartSimpleHorizontalIconThinSharp } from "../static/sharp/c.js";
import { ChartSimpleHorizontalIconLight as ChartSimpleHorizontalIconLightSharpDuotone, ChartSimpleHorizontalIconRegular as ChartSimpleHorizontalIconRegularSharpDuotone, ChartSimpleHorizontalIconSolid as ChartSimpleHorizontalIconSolidSharpDuotone, ChartSimpleHorizontalIconThin as ChartSimpleHorizontalIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartSimpleHorizontalIconLightClassic,
    "regular": ChartSimpleHorizontalIconRegularClassic,
    "solid": ChartSimpleHorizontalIconSolidClassic,
    "thin": ChartSimpleHorizontalIconThinClassic,
  },
  "duotone": {
    "default": ChartSimpleHorizontalIconDefaultDuotone,
    "light": ChartSimpleHorizontalIconLightDuotone,
    "regular": ChartSimpleHorizontalIconRegularDuotone,
    "thin": ChartSimpleHorizontalIconThinDuotone,
  },
  "sharp": {
    "light": ChartSimpleHorizontalIconLightSharp,
    "regular": ChartSimpleHorizontalIconRegularSharp,
    "solid": ChartSimpleHorizontalIconSolidSharp,
    "thin": ChartSimpleHorizontalIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartSimpleHorizontalIconLightSharpDuotone,
    "regular": ChartSimpleHorizontalIconRegularSharpDuotone,
    "solid": ChartSimpleHorizontalIconSolidSharpDuotone,
    "thin": ChartSimpleHorizontalIconThinSharpDuotone,
  },
};

export const ChartSimpleHorizontalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

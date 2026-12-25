import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartScatterBubbleIconLight as ChartScatterBubbleIconLightClassic, ChartScatterBubbleIconRegular as ChartScatterBubbleIconRegularClassic, ChartScatterBubbleIconSolid as ChartScatterBubbleIconSolidClassic, ChartScatterBubbleIconThin as ChartScatterBubbleIconThinClassic } from "../static/classic/c.js";
import { ChartScatterBubbleIconDefault as ChartScatterBubbleIconDefaultDuotone, ChartScatterBubbleIconLight as ChartScatterBubbleIconLightDuotone, ChartScatterBubbleIconRegular as ChartScatterBubbleIconRegularDuotone, ChartScatterBubbleIconThin as ChartScatterBubbleIconThinDuotone } from "../static/duotone/c.js";
import { ChartScatterBubbleIconLight as ChartScatterBubbleIconLightSharp, ChartScatterBubbleIconRegular as ChartScatterBubbleIconRegularSharp, ChartScatterBubbleIconSolid as ChartScatterBubbleIconSolidSharp, ChartScatterBubbleIconThin as ChartScatterBubbleIconThinSharp } from "../static/sharp/c.js";
import { ChartScatterBubbleIconLight as ChartScatterBubbleIconLightSharpDuotone, ChartScatterBubbleIconRegular as ChartScatterBubbleIconRegularSharpDuotone, ChartScatterBubbleIconSolid as ChartScatterBubbleIconSolidSharpDuotone, ChartScatterBubbleIconThin as ChartScatterBubbleIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartScatterBubbleIconLightClassic,
    "regular": ChartScatterBubbleIconRegularClassic,
    "solid": ChartScatterBubbleIconSolidClassic,
    "thin": ChartScatterBubbleIconThinClassic,
  },
  "duotone": {
    "default": ChartScatterBubbleIconDefaultDuotone,
    "light": ChartScatterBubbleIconLightDuotone,
    "regular": ChartScatterBubbleIconRegularDuotone,
    "thin": ChartScatterBubbleIconThinDuotone,
  },
  "sharp": {
    "light": ChartScatterBubbleIconLightSharp,
    "regular": ChartScatterBubbleIconRegularSharp,
    "solid": ChartScatterBubbleIconSolidSharp,
    "thin": ChartScatterBubbleIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartScatterBubbleIconLightSharpDuotone,
    "regular": ChartScatterBubbleIconRegularSharpDuotone,
    "solid": ChartScatterBubbleIconSolidSharpDuotone,
    "thin": ChartScatterBubbleIconThinSharpDuotone,
  },
};

export const ChartScatterBubbleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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

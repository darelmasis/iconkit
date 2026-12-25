import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChartKanbanIconLight as ChartKanbanIconLightClassic, ChartKanbanIconRegular as ChartKanbanIconRegularClassic, ChartKanbanIconSolid as ChartKanbanIconSolidClassic, ChartKanbanIconThin as ChartKanbanIconThinClassic } from "../static/classic/c.js";
import { ChartKanbanIconDefault as ChartKanbanIconDefaultDuotone, ChartKanbanIconLight as ChartKanbanIconLightDuotone, ChartKanbanIconRegular as ChartKanbanIconRegularDuotone, ChartKanbanIconThin as ChartKanbanIconThinDuotone } from "../static/duotone/c.js";
import { ChartKanbanIconLight as ChartKanbanIconLightSharp, ChartKanbanIconRegular as ChartKanbanIconRegularSharp, ChartKanbanIconSolid as ChartKanbanIconSolidSharp, ChartKanbanIconThin as ChartKanbanIconThinSharp } from "../static/sharp/c.js";
import { ChartKanbanIconLight as ChartKanbanIconLightSharpDuotone, ChartKanbanIconRegular as ChartKanbanIconRegularSharpDuotone, ChartKanbanIconSolid as ChartKanbanIconSolidSharpDuotone, ChartKanbanIconThin as ChartKanbanIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChartKanbanIconLightClassic,
    "regular": ChartKanbanIconRegularClassic,
    "solid": ChartKanbanIconSolidClassic,
    "thin": ChartKanbanIconThinClassic,
  },
  "duotone": {
    "default": ChartKanbanIconDefaultDuotone,
    "light": ChartKanbanIconLightDuotone,
    "regular": ChartKanbanIconRegularDuotone,
    "thin": ChartKanbanIconThinDuotone,
  },
  "sharp": {
    "light": ChartKanbanIconLightSharp,
    "regular": ChartKanbanIconRegularSharp,
    "solid": ChartKanbanIconSolidSharp,
    "thin": ChartKanbanIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChartKanbanIconLightSharpDuotone,
    "regular": ChartKanbanIconRegularSharpDuotone,
    "solid": ChartKanbanIconSolidSharpDuotone,
    "thin": ChartKanbanIconThinSharpDuotone,
  },
};

export const ChartKanbanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
